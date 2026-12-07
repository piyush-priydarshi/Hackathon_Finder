import { Suspense } from "react";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignupForm } from "@/features/auth/components/signup-form";

async function SignupContent() {
  await connection();
  const configured = isSupabaseConfigured();

  return (
    <AuthShell
      title="Create your account"
      subtitle="Open to students, recent graduates, and independent developers. Find teammates and ship together."
      supabaseConfigured={configured}
    >
      <SignupForm />
    </AuthShell>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading registration...
        </div>
      }
    >
      <SignupContent />
    </Suspense>
  );
}
