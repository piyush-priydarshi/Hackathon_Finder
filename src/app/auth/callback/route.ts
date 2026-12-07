import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function resolveCallbackOrigin(request: NextRequest): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (siteUrl) {
    return siteUrl.replace(/\/+$/, "");
  }
  const { origin: requestOrigin } = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  return forwardedHost
    ? `${forwardedProto}://${forwardedHost}`
    : requestOrigin;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const origin = resolveCallbackOrigin(request);

  const errorParam = searchParams.get("error");
  const errorCode = searchParams.get("error_code");
  const errorDescription = searchParams.get("error_description");
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const nextParam = searchParams.get("next");

  // 1. Explicit Supabase error in query string (e.g. otp_expired)
  if (errorParam || errorCode) {
    console.error("[auth/callback] Supabase redirect error:", {
      error: errorParam,
      errorCode,
      errorDescription,
    });
    return NextResponse.redirect(`${origin}/verified?error=1`);
  }

  if (!isSupabaseConfigured()) {
    console.error("[auth/callback] Supabase environment variables are not configured.");
    return NextResponse.redirect(`${origin}/verified?error=1`);
  }

  const supabase = await createClient();

  // Optional token_hash verification path (if template uses token_hash)
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (error) {
      console.error("[auth/callback] verifyOtp error:", {
        message: error.message,
        code: error.code,
        status: error.status,
      });
      return NextResponse.redirect(`${origin}/verified?error=1`);
    }

    if (type === "recovery" || nextParam === "/reset-password") {
      return NextResponse.redirect(`${origin}/reset-password`);
    }

    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/verified`);
  }

  // 2. PKCE code path from default {{ .ConfirmationURL }} redirect
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      // Log exact error server-side; for email confirmation, Supabase already
      // verified the account before redirecting here (common when opened in
      // another browser/device without the PKCE code_verifier cookie).
      console.error("[auth/callback] exchangeCodeForSession error:", {
        message: error.message,
        code: error.code,
        status: error.status,
      });

      if (type === "recovery" || nextParam === "/reset-password") {
        return NextResponse.redirect(`${origin}/verified?error=1`);
      }
    } else if (type === "recovery" || nextParam === "/reset-password") {
      return NextResponse.redirect(`${origin}/reset-password`);
    }
  }

  // 3. Sign out so user signs in manually, then redirect to /verified
  await supabase.auth.signOut();
  return NextResponse.redirect(`${origin}/verified`);
}
