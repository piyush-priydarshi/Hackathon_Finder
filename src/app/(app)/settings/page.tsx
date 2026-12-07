import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import {
  getCatalogSkillsAndInterests,
  getFullBuilderProfile,
} from "@/features/profiles/queries";
import { OnboardingWizard } from "@/features/profiles/components/onboarding-wizard";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

function SettingsSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-pulse">
      <div className="h-44 rounded-2xl border border-white/10 bg-[#111111]" />
      <div className="h-64 rounded-2xl border border-white/10 bg-[#111111]" />
    </div>
  );
}

async function SettingsContent() {
  await connection();

  if (!isSupabaseConfigured()) {
    redirect("/login?setup=required");
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    redirect("/login?redirectTo=/settings");
  }

  const [profile, catalog] = await Promise.all([
    getFullBuilderProfile(supabase, user.id),
    getCatalogSkillsAndInterests(supabase),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <div>
        <p className="font-mono text-xs tracking-widest text-[#E51B2B] uppercase">
          Account &amp; Profile Settings
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white">
          Manage your builder profile
        </h1>
        <p className="mt-1 text-sm text-[#A0A0A0]">
          Signed in as <span className="text-white">{user.email}</span>
        </p>
      </div>

      <OnboardingWizard
        userId={user.id}
        initialProfile={profile}
        catalogSkills={catalog.skills}
        catalogInterests={catalog.interests}
        mode="settings"
      />

      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h2 className="font-display text-lg font-bold text-white">
          Security &amp; Password
        </h2>
        <p className="mt-1 text-xs text-[#A0A0A0]">
          Update your password for your authenticated Supabase session.
        </p>
        <div className="mt-5 max-w-md">
          <ResetPasswordForm />
        </div>
      </section>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <SettingsContent />
    </Suspense>
  );
}
