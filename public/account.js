import config from './config.js';
import { accountMayExist, callbackPresent, consumeCallback, returnKey, saveReturn, validAuthorizeUrl, validRedirect } from './auth-flow.js';

const sdkUrl = new URL('./vendor/supabase-2.117.2.js', import.meta.url).href;
const sdkIntegrity = 'sha384-Rj26LVGvoeRVR6+mwQmFfcR3QOBEwT+ZmuCWpuiqeTzJpCs0ER4ITAWGb4Hiy3Ok';
export const accountConfigured = Boolean(config.supabaseUrl && config.supabaseKey?.startsWith('sb_publishable_') &&
  typeof window !== 'undefined' && validRedirect(config, new URL(window.location.href)));
let client;
let sdkPromise;
let clientPromise;
let subscription;
let generation = 0;
let verifiedId = null;

export function needsAccount(page) {
  return accountConfigured && (page === 'panel' || callbackPresent(window.location.href) ||
    accountMayExist(config, window.localStorage));
}
function loadSdk() {
  if (!sdkPromise) sdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = sdkUrl;
    script.integrity = sdkIntegrity;
    script.crossOrigin = 'anonymous';
    script.referrerPolicy = 'no-referrer';
    script.async = true;
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('Authentication SDK unavailable'));
    };
    const timeout = setTimeout(fail, 12000);
    script.onload = () => {
      clearTimeout(timeout);
      if (window.supabase?.createClient) resolve(window.supabase);
      else fail();
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch(error => { sdkPromise = undefined; throw error; });
  return sdkPromise;
}
async function getClient() {
  if (!accountConfigured) throw new Error('Authentication unavailable');
  if (!clientPromise) clientPromise = loadSdk().then(sdk => {
    client = sdk.createClient(config.supabaseUrl, config.supabaseKey, {
      auth: { flowType: 'pkce', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true }
    });
    return client;
  }).catch(error => { clientPromise = undefined; throw error; });
  return clientPromise;
}
async function verifiedUser(auth, session) {
  if (!session?.access_token) return null;
  const { data, error } = await auth.getUser(session.access_token);
  if (error || !data?.user?.id || data.user.id !== session.user?.id || data.user.is_anonymous) {
    throw new Error('Session verification failed');
  }
  return data.user;
}

export async function openAccount(onUser, onError, onPending) {
  // Scrub the auth code/error before loading the SDK or any other network resource.
  const callback = consumeCallback(window.location.href, window.sessionStorage, config);
  if (callback) history.replaceState(history.state, '', callback.clean);
  const c = await getClient();
  if (callback?.failed) throw new Error('Google sign-in did not finish');
  subscription?.unsubscribe();
  subscription = undefined;
  const initial = ++generation;
  if (callback?.code) {
    const { error } = await c.auth.exchangeCodeForSession(callback.code);
    if (error) throw new Error('Google sign-in did not finish');
  }
  const publish = user => { verifiedId = user?.id ?? null; onUser(user); };
  subscription = c.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') return;
    const current = ++generation;
    // Auth client callbacks may hold an internal lock; verify outside the callback.
    // Detach the previous verified identity while a new identity is being checked.
    setTimeout(async () => {
      if (current !== generation) return;
      if (verifiedId && verifiedId !== session?.user?.id) { publish(null); if (session?.user?.id) onPending?.(); }
      try {
        const user = await verifiedUser(c.auth, session);
        if (current === generation) publish(user);
      } catch {
        if (current === generation) { publish(null); onError?.(); }
      }
    }, 0);
  }).data.subscription;
  try {
    const { data, error } = await c.auth.getSession();
    if (error) throw new Error('Authentication unavailable');
    const user = await verifiedUser(c.auth, data?.session);
    if (initial === generation) publish(user);
  } catch (error) {
    if (initial === generation) { publish(null); throw error; }
  }
}

export async function googleSignIn(returnPath) {
  const c = await getClient();
  saveReturn(window.sessionStorage, returnPath || window.location.hash);
  try {
    const { data, error } = await c.auth.signInWithOAuth({
      provider: 'google', options: { redirectTo: config.authRedirect, skipBrowserRedirect: true }
    });
    if (error || !validAuthorizeUrl(data?.url, config)) throw new Error('Google sign-in unavailable');
    window.location.assign(data.url);
  } catch (error) {
    try { window.sessionStorage.removeItem(returnKey); } catch { /* best effort */ }
    throw error;
  }
}

export async function signOut() {
  generation++;
  const { error } = await client.auth.signOut({ scope: 'local' });
  if (error) throw error;
}

export async function readStudent(userId) {
  const [attempts, saved] = await Promise.all([
    client.from('quiz_attempts').select('id, lesson_id, score, total, created_at')
      .eq('user_id', userId).order('created_at', { ascending: false }),
    client.from('saved_programs').select('program_id').eq('user_id', userId)
  ]);
  if (attempts.error || saved.error) throw attempts.error || saved.error;
  return { attempts: attempts.data, saved: new Set(saved.data.map(row => row.program_id)) };
}

export async function recordAttempt(userId, lesson, attempt) {
  const { error } = await client.from('quiz_attempts').upsert({
    id: attempt.id, user_id: userId, lesson_id: lesson.id,
    score: attempt.score, total: lesson.questions.length
  }, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function setBookmark(userId, programId, save) {
  const table = client.from('saved_programs');
  const { error } = save
    ? await table.upsert({ user_id: userId, program_id: programId }, { onConflict: 'user_id,program_id', ignoreDuplicates: true })
    : await table.delete().eq('user_id', userId).eq('program_id', programId);
  if (error) throw error;
}
