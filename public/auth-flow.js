// PKCE state contains only a local navigation destination, never identity or tokens.
export const returnKey = 'sezac-oauth-return-v1';
export const canonicalRedirect = 'https://sezac.sezarlabs.com/public/';
const accountRoute = '#/panel';
const callbackKeys = ['code', 'error', 'error_code', 'error_description', 'error_uri',
  'state', 'access_token', 'refresh_token', 'provider_token', 'provider_refresh_token', 'token_type', 'expires_at', 'expires_in'];
const callbackSignals = ['code', 'error', 'error_code', 'error_description', 'access_token', 'refresh_token', 'provider_token', 'provider_refresh_token'];

export function safeReturnPath(value) {
  if (typeof value !== 'string') return accountRoute;
  if (/^#\/(?:lessons|path|tests|dictionary|universities|syllabus|panel)?$/.test(value)) return value;
  if (/^#\/(?:lessons|universities|quiz)\/[a-z0-9_-]{1,80}$/.test(value)) return value;
  return accountRoute;
}
export function validRedirect(config, current) {
  try {
    const target = new URL(config.authRedirect);
    if (target.search || target.hash || target.username || target.password || target.origin !== current.origin) return false;
    if (target.href === canonicalRedirect) return ['/public/', '/public/index.html', '/', '/index.html'].includes(current.pathname);
    // Only the explicitly configured loopback development server may use HTTP.
    return target.protocol === 'http:' && target.hostname === '127.0.0.1' &&
      Boolean(target.port) && target.pathname === '/' && ['/', '/index.html'].includes(current.pathname);
  } catch { return false; }
}
export function callbackPresent(url) {
  const params = new URL(url).searchParams;
  const hash = new URL(url).hash;
  const fragment = hash.startsWith('#/') ? null : new URLSearchParams(hash.slice(1));
  return callbackSignals.some(key => params.has(key) || fragment?.has(key));
}
export function saveReturn(storage, path, now = Date.now()) {
  storage.setItem(returnKey, JSON.stringify({ path: safeReturnPath(path), at: now }));
}
export function consumeCallback(url, storage, config, now = Date.now()) {
  const clean = new URL(url);
  if (!callbackPresent(clean)) return null;
  const fragment = clean.hash.startsWith('#/') ? null : new URLSearchParams(clean.hash.slice(1));
  const codes = clean.searchParams.getAll('code');
  const code = codes.length === 1 ? codes[0] : null;
  const failed = callbackSignals.filter(key => key !== 'code').some(key =>
    clean.searchParams.has(key) || fragment?.has(key)) || Boolean(fragment?.has('code'));
  let pending;
  try {
    pending = JSON.parse(storage.getItem(returnKey) || 'null');
    storage.removeItem(returnKey);
    // Remove the old pre-release marker; it was intentionally not trusted.
    storage.removeItem('sezac-oauth-return');
  } catch { pending = null; }
  const valid = validRedirect(config, clean) && !failed && Boolean(code) &&
    typeof pending?.at === 'number' && Number.isFinite(pending.at) &&
    now - pending.at >= 0 && now - pending.at <= 15 * 60 * 1000;
  for (const key of callbackKeys) clean.searchParams.delete(key);
  clean.hash = valid ? safeReturnPath(pending.path) : accountRoute;
  return { clean, code: valid ? code : null, failed: !valid };
}
export function validAuthorizeUrl(value, config) {
  try {
    const url = new URL(value);
    return url.origin === new URL(config.supabaseUrl).origin &&
      url.pathname === '/auth/v1/authorize' && !url.username && !url.password && !url.hash &&
      url.searchParams.getAll('provider').length === 1 && url.searchParams.get('provider') === 'google' &&
      url.searchParams.getAll('redirect_to').length === 1 && url.searchParams.get('redirect_to') === config.authRedirect &&
      Boolean(url.searchParams.get('code_challenge')) && url.searchParams.get('code_challenge_method')?.toLowerCase() === 's256';
  } catch { return false; }
}
export function accountMayExist(config, storage) {
  try {
    const project = new URL(config.supabaseUrl).hostname.split('.')[0];
    // Read only the presence of this origin's SDK session; never copy its value.
    return Boolean(storage.getItem('sb-' + project + '-auth-token'));
  } catch { return false; }
}
