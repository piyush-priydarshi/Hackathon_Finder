import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { HackForgeLogo } from "@/components/brand/hackforge-logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import {
  getCatalogSkillsAndInterests,
  getFullBuilderProfile,
} from "@/features/profiles/queries";
import { OnboardingWizard } from "@/features/profiles/components/onboarding-wizard";

async function OnboardingContent() {
  await connection();

  if (!isSupabaseConfigured()) {
    redirect("/login?setup=required");
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    redirect("/login?redirectTo=/onboarding");
  }

  const [profile, catalog] = await Promise.all([
    getFullBuilderProfile(supabase, user.id),
    getCatalogSkillsAndInterests(supabase),
  ]);

  return (
    <div className="min-h-dvh bg-[#080808] pb-[env(safe-area-inset-bottom)] text-white">
      <header className="border-b border-white/10 bg-[#0b0b0b]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <HackForgeLogo href="/" size="md" showTag />
          {profile?.onboarding_completed && (
            <Link
              href="/dashboard"
              className="rounded-full border border-white/15 bg-[#171717] px-4 py-1.5 text-xs font-medium text-white hover:border-[#E51B2B]"
            >
              Back to Dashboard
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <p className="font-mono text-xs tracking-widest text-[#E51B2B] uppercase">
            Builder Onboarding
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Set up your hackathon profile
          </h1>
          <p className="mt-2 text-sm text-[#A0A0A0]">
            Tell teammates about your skills, institution or independent
            background, availability, and domains so HACKFORGE can match you
            accurately.
          </p>
        </div>

        <OnboardingWizard
          userId={user.id}
          initialProfile={profile}
          catalogSkills={catalog.skills}
          catalogInterests={catalog.interests}
          mode="onboarding"
        />
      </main>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading onboarding...
        </div>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
