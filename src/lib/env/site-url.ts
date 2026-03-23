/**
 * Canonical site origin for redirects and OAuth/magic-link callbacks.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://otakumy.example).
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.replace(/^https?:\/\//, "");
    return `https://${host}`;
  }
  return "http://localhost:3000";
}

/** Full URL Supabase should redirect to after email OTP or OAuth (PKCE). */
export function getAuthCallbackUrl(): string {
  return `${getSiteUrl()}/api/auth/confirm`;
}
