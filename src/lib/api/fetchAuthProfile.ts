import { createClient } from "@/lib/supabase/client";
import { authUserSchema, profileFromAuthUser, type UserProfile } from "@/schemas/userProfile";

/**
 * Fetches the current user from the Supabase Auth server (`getUser()`), not from
 * cookies alone (`getSession()`), so the session is validated server-side.
 */
export async function fetchAuthProfile(): Promise<UserProfile | null> {
  const supabase = createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }
  if (!user) {
    return null;
  }

  const parsed = authUserSchema.parse(user);
  return profileFromAuthUser(parsed);
}
