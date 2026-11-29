import { createClient } from '@supabase/supabase-js';

// The public anon key and URL are stored in the .env file (already ignored by git)
const supabaseUrl = import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
