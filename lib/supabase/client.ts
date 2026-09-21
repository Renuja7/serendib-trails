import { createBrowserClient } from '@supabase/ssr';
import { supabaseAnonKey, supabaseUrl } from './config';

/** Browser client - use inside Client Components only. */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
