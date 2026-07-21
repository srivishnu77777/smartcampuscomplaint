/* ==========================================================================
   SUPABASE CLIENT CONFIGURATION & INITIALIZATION
   Project ID: wbyamomabfdvcygjvsvp
   URL: https://wbyamomabfdvcygjvsvp.supabase.co
   ========================================================================== */

const SUPABASE_URL = "https://wbyamomabfdvcygjvsvp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_HDqxPulRFhl5lZNIaR1UEw_vLMehRSc";

let supabaseClient = null;

function initSupabase() {
  if (typeof supabase !== 'undefined' && supabase.createClient) {
    try {
      supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      console.log("⚡ Supabase Client initialized for project: wbyamomabfdvcygjvsvp");
      return true;
    } catch (err) {
      console.warn("Supabase initialization warning:", err);
    }
  }
  return false;
}

// Attempt initialization immediately or on script load
initSupabase();
