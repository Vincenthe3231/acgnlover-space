
import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

// Creates a server-side Supabase client tied to the incoming request and a mutable response
// The returned `res` will have cookies set by Supabase auth methods (signIn/signOut) applied to it.
export const createServerSupabase = (request: NextRequest) => {
  let res = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    supabaseUrl!,
    supabaseKey!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Apply cookies to the response so the browser receives them
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options)
          );
          // Recreate response to ensure cookies are included
          res = NextResponse.next({ request });
        },
      },
    }
  );

  return { supabase, res };
};
