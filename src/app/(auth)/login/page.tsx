import { Suspense } from "react";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { LoginForm } from "@/features/auth/components/login-form";

interface LoginPageProps {
  searchParams: Promise<{
    redirectTo?: string;
    error?: string;
    setup?: string;
  }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  await connection();
  const params = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to discover hackathon teammates, manage teams, and review invitations."
      supabaseConfigured={configured}
    >
      <LoginForm
        redirectTo={params.redirectTo}
        initialError={params.error}
        setupRequired={params.setup === "required"}
      />
    </AuthShell>
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading sign-in...
        </div>
      }
    >
      <LoginContent searchParams={props.searchParams} />
    </Suspense>
  );
}
