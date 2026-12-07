import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

async function ResetPasswordContent() {
  await connection();
  const configured = isSupabaseConfigured();
  let hasUser = false;

  if (configured) {
    const { user } = await getAuthenticatedUser();
    hasUser = Boolean(user);
  }

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password for your HACKFORGE builder account."
      supabaseConfigured={configured}
    >
      {configured && !hasUser ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E51B2B]/40 bg-[#E51B2B]/10 p-4 text-xs leading-relaxed text-white">
            Your recovery link is missing or expired. Request a new password
            reset email to continue.
          </div>
          <Link
            href="/forgot-password"
            className="flex w-full items-center justify-center rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#cc1726]"
          >
            Request New Link
          </Link>
        </div>
      ) : (
        <ResetPasswordForm />
      )}
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Verifying recovery session...
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
