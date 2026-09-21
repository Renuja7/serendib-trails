export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/** Show the "Continue with Google" button (only after Google is enabled in Supabase). */
export const googleAuthEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH === 'true';

/** When false the app runs in demo mode: local sample data, browser-only favourites and trips. */
export const isSupabaseConfigured = Boolean(supabaseUrl.startsWith('http') && supabaseAnonKey);
