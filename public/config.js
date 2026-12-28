// Public browser configuration for the approved SezAc origin only.
// No service-role token, database credentials, or Google OAuth secrets belong here.
// Legacy mirrors continue to offer guest access rather than sharing an IPS-origin session.
const production = typeof window !== 'undefined' && window.location.origin === 'https://sezac.sezarlabs.com';
export default production ? {
  supabaseUrl: 'https://eqhnsfyxolsdekshjaew.supabase.co',
  supabaseKey: 'sb_publishable_qUZzPzUrc0Tgp_ksmxIy0g_gT5FDftR',
  authRedirect: 'https://sezac.sezarlabs.com/public/'
} : { supabaseUrl: '', supabaseKey: '', authRedirect: '' };
