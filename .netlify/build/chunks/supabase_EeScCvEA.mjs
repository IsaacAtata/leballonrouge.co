import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://wzfjjpnqgvezkvcmzcrw.supabase.co";
const supabaseAnonKey = "sb_publishable_uzZfl6to1vwWV8o-XuyYIA_NU43dECR";
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    flowType: "pkce",
    // CRITICAL for server-side session exchange
    persistSession: false,
    // We manage sessions via cookies, not localStorage
    autoRefreshToken: false
    // Handled manually in middleware
  }
});

export { supabase as s };
