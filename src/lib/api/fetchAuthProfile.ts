import { createClient } from "@/lib/supabase/client";
import { authUserSchema, profileFromAuthUser, type UserProfile } from "@/schemas/userProfile";

/**
 * Fetches the current Supabase session user and maps to a validated UserProfile.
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
