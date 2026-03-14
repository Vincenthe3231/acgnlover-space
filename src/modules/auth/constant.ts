export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
export const AUTH_CALLBACK_URL = process.env.NEXT_SUPABASE_OAUTH_CALLBACK_URL || 'http://localhost:3000/api/auth/confirm';
