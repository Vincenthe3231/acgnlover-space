/**
 * Best-effort client IP from proxy headers (Vercel, Cloudflare, nginx, etc.).
 * Never trust a client-supplied IP in the request body.
 */
export function getClientIpFromHeaders(headers: { get(name: string): string | null }): string | null {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = headers.get("x-real-ip");
  if (real?.trim()) return real.trim();
  const cf = headers.get("cf-connecting-ip");
  if (cf?.trim()) return cf.trim();
  return null;
}
