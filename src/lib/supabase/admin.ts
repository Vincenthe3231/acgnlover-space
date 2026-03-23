import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client with the service role key. Bypasses RLS.
 * Use only in Route Handlers / Server Actions — never import in client components.
 */
export function createServiceRoleClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return null;
  }
  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
