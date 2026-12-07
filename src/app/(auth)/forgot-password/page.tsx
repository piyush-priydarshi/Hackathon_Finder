import { Suspense } from "react";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

async function ForgotPasswordContent() {
  await connection();
  const configured = isSupabaseConfigured();

  return (
    <AuthShell
      title="Recover your password"
      subtitle="Enter your email address and we will send a secure Supabase recovery link."
      supabaseConfigured={configured}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading recovery...
        </div>
      }
    >
      <ForgotPasswordContent />
    </Suspense>
  );
}
