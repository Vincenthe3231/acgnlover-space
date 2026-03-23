import { createClient } from "@/lib/supabase/server";

/**
 * Verified JWT claims (prefer over getSession() for auth decisions on the server).
 */
export async function getAuthClaims() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) return null;
  return data.claims;
}

/** Authenticated user id from verified claims, or null. */
export async function getAuthUserId(): Promise<string | null> {
  const claims = await getAuthClaims();
  const sub = claims?.sub;
  return typeof sub === "string" ? sub : null;
}

/**
 * Fresh user record from the Auth server (extra round-trip). Use when you need
 * metadata, email, or server-side session validity beyond the JWT.
 */
export async function getAuthUser() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return null;
  return user;
}
