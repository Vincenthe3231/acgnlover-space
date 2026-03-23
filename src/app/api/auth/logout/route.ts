import { createRouteHandlerSupabase } from "@/lib/supabase/route-handler";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { supabase, res } = createRouteHandlerSupabase(request);
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.warn("supabase signOut warning", error);
    }

    // Return success response with cookie headers from supabase
    const response = NextResponse.json({ success: true }, { status: 200 });
    
    // Copy set-cookie headers from the supabase response
    const setCookieHeader = res.headers.getSetCookie();
    if (setCookieHeader.length > 0) {
      setCookieHeader.forEach(cookie => {
        response.headers.append('Set-Cookie', cookie);
      });
    }
    
    return response;
  } catch (err) {
    console.error("Logout handler error", err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}