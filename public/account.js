import config from './config.js';

const storageKey = 'sezac-oauth-return';
const sdkUrl = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.86.0/dist/umd/supabase.min.js';
export const accountConfigured = Boolean(config.supabaseUrl && config.supabaseKey?.startsWith('sb_publishable_'));
let client;

function loadSdk() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = sdkUrl;
    script.async = true;
    const timeout = setTimeout(() => {
      script.remove();
      reject(new Error('Auth SDK timed out'));
    }, 12000);
    script.onload = () => {
      clearTimeout(timeout);
      resolve(window.supabase);
    };
    script.onerror = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('Auth SDK could not be loaded'));
    };
    document.head.append(script);
  });
}

export async function openAccount(onUser) {
  const callback = new URL(window.location.href);
  const hasCallback = ['code', 'error', 'error_code', 'error_description']
    .some(key => callback.searchParams.has(key));
  const failed = callback.searchParams.has('error') || callback.searchParams.has('error_code');
  const sdk = await loadSdk();
  client = sdk.createClient(config.supabaseUrl, config.supabaseKey, {
    auth: { flowType: 'pkce', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true }
  });
  if (hasCallback) {
    const returnPath = sessionStorage.getItem(storageKey);
    sessionStorage.removeItem(storageKey);
    const code = callback.searchParams.get('code');
    for (const key of ['code', 'error', 'error_code', 'error_description']) callback.searchParams.delete(key);
    if (/^#\/(?:[a-z0-9/-]*)$/.test(returnPath || '')) callback.hash = returnPath;
    history.replaceState(null, '', callback);
    if (failed || !code) throw new Error('Google sign-in did not finish');
    const { error } = await client.auth.exchangeCodeForSession(code);
    if (error) throw error;
  }
  const { data, error } = await client.auth.getSession();
  if (error) throw error;
  client.auth.onAuthStateChange((_event, session) => onUser(session?.user ?? null));
  return data.session?.user ?? null;
}

export async function googleSignIn(returnPath) {
  const redirectTo = new URL(window.location.pathname, window.location.origin).href;
  sessionStorage.setItem(storageKey, returnPath || window.location.hash || '#/panel');
  const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
  if (error) throw error;
}

export async function signOut() {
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
