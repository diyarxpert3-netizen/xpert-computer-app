import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://gtvtyqmpnccnwivjwgab.supabase.co';
const supabaseKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_efSda60gz0ck_QD314MtTQ_dn48sUyf';

export const supabase = createClient(supabaseUrl, supabaseKey);
