import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/admin";
import { getClientIpFromHeaders } from "@/lib/get-client-ip";

/**
 * Records a visit with IP derived from proxy headers (never from the request body).
 * Inserts use the Supabase service role from the server only; see supabase/migrations/*_visitor_ips.sql.
 */
export async function POST(request: NextRequest) {
  const recordedAt = new Date().toISOString();
  const ip = getClientIpFromHeaders(request.headers) ?? "unknown";
  const userAgent = request.headers.get("user-agent");

  let path: string | null = null;
  try {
    const body = (await request.json()) as { path?: string };
    if (typeof body.path === "string" && body.path.length < 2048) {
      path = body.path;
    }
  } catch {
    // empty body is fine
  }

  const supabaseUser = await createClient();
  const {
    data: { user },
  } = await supabaseUser.auth.getUser();

  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json(
      {
        ok: true,
        recordedAt,
        skipped: true,
        reason: "service_role_unconfigured",
      },
      { status: 200 },
    );
  }

  const { error } = await admin.from("visitor_ips").insert({
    ip,
    path,
    user_agent: userAgent,
    user_id: user?.id ?? null,
  });

  if (error) {
    console.error("visitor_ips insert", error.message);
    return NextResponse.json({ ok: false, recordedAt, error: "insert_failed" }, { status: 500 });
  }

  const payload: {
    ok: true;
    recordedAt: string;
    ip?: string;
  } = { ok: true, recordedAt };

  if (process.env.NODE_ENV === "development") {
    payload.ip = ip;
  }

  return NextResponse.json(payload);
}
