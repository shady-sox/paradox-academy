const SUPABASE_URL = 'https://gnzgfrbnoliwfudirtqe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fvJstMZb_0EHqsn0e_XWOQ_f03ZHHJj';

function createParadoxSupabaseClient() {
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Supabase JS SDK failed to load.');
    return null;
  }

  return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true
    }
  });
}

window.paradoxSupabase = createParadoxSupabaseClient();