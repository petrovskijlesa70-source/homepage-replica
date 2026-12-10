import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tbvovtvadobephrrkoyz.supabase.co";
const supabaseAnonKey = "sb_publishable_gRYeBHbbEzoDQi13pmtDDA_HRRywd8K";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
