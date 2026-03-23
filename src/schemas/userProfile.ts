import { z } from "zod";

/** Supabase Auth user row — validated subset we use in the app */
export const authUserSchema = z
  .object({
    id: z.string().uuid(),
    email: z
      .union([z.string().email(), z.literal("")])
      .optional()
      .nullable(),
    phone: z.string().optional().nullable(),
    created_at: z.string().optional(),
    updated_at: z.string().optional(),
    last_sign_in_at: z.string().optional().nullable(),
    app_metadata: z.record(z.string(), z.unknown()).optional(),
    user_metadata: z.record(z.string(), z.unknown()).optional(),
    aud: z.string().optional(),
    role: z.string().optional(),
  })
  .passthrough();

export type AuthUser = z.infer<typeof authUserSchema>;

/** Normalized profile derived from auth + metadata (extend when a profiles table exists) */
export const userProfileSchema = z.object({
  id: z.string().uuid(),
  email: z
    .union([z.string().email(), z.literal("")])
    .optional()
    .nullable(),
  displayName: z.string().optional().nullable(),
  avatarUrl: z.string().optional().nullable(),
  /** Raw auth user for advanced use */
  raw: authUserSchema.optional(),
});

export type UserProfile = z.infer<typeof userProfileSchema>;

export function profileFromAuthUser(user: AuthUser): UserProfile {
  const meta = user.user_metadata ?? {};
  const displayName =
    (typeof meta.full_name === "string" && meta.full_name) ||
    (typeof meta.name === "string" && meta.name) ||
    (typeof meta.user_name === "string" && meta.user_name) ||
    null;
  const avatarUrl =
    (typeof meta.avatar_url === "string" && meta.avatar_url) ||
    (typeof meta.picture === "string" && meta.picture) ||
    null;

  const email =
    user.email && user.email.length > 0 ? user.email : null;

  return userProfileSchema.parse({
    id: user.id,
    email,
    displayName,
    avatarUrl,
    raw: user,
  });
}
