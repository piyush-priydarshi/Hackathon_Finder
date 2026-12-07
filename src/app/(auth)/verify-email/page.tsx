import { Suspense } from "react";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { VerifyEmailCard } from "@/features/auth/components/verify-email-card";

interface VerifyEmailPageProps {
  searchParams: Promise<{ email?: string }>;
}

async function VerifyEmailContent({ searchParams }: VerifyEmailPageProps) {
  await connection();
  const params = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <AuthShell
      title="Check your inbox"
      subtitle="Verify your email address to activate your HACKFORGE builder account."
      supabaseConfigured={configured}
    >
      <VerifyEmailCard initialEmail={params.email ?? ""} />
    </AuthShell>
  );
}

export default function VerifyEmailPage(props: VerifyEmailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading verification...
        </div>
      }
    >
      <VerifyEmailContent searchParams={props.searchParams} />
    </Suspense>
  );
}
