import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

/**
 * Supabase server client for Route Handlers where the response must carry Set-Cookie.
 * (Distinct from the root Next.js `proxy.ts` session refresh.)
 */
export function createRouteHandlerSupabase(request: NextRequest) {
  let res = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          res.cookies.set(name, value, options),
        );
        res = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
      },
    },
  });

  return { supabase, res };
}
