"use server";

import { revalidatePath } from "next/cache";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  onboardingProfileSchema,
  type OnboardingProfileInput,
} from "@/lib/validation/profile";

function toSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function saveBuilderProfileAction(
  payload: OnboardingProfileInput
): Promise<{ ok: boolean; message: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, message: "Supabase is not configured." };
  }

  const parsed = onboardingProfileSchema.safeParse(payload);
  if (!parsed.success) {
    const firstError =
      Object.values(parsed.error.flatten().fieldErrors).flat()[0] ??
      "Please check all required profile fields.";
    return { ok: false, message: firstError };
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false, message: "Your session expired. Please sign in again." };
  }

  const data = parsed.data;

  const skillSlugs = data.selectedSkills
    .map((s) => ({ ...s, slug: toSlug(s.name) }))
    .filter((s) => Boolean(s.slug));

  const interestSlugs = data.selectedInterests
    .map((name) => ({ name, slug: toSlug(name) }))
    .filter((i) => Boolean(i.slug));

  // Batch upsert profile + catalog tags + clear old links in parallel
  const [profileRes, skillsUpsertRes, interestsUpsertRes] = await Promise.all([
    supabase.from("profiles").upsert(
      {
        id: user.id,
        full_name: data.fullName,
        user_type: data.userType,
        college_name: data.collegeName || null,
        degree: data.degree || null,
        department: data.department || null,
        year_of_study: data.yearOfStudy || null,
        country: data.country,
        state: data.state || null,
        city: data.city || null,
        experience_level: data.experienceLevel,
        preferred_roles: data.preferredRoles,
        availability: data.availability,
        looking_for_team: data.lookingForTeam,
        looking_for_teammates: data.lookingForTeammates,
        github_url: data.githubUrl || null,
        linkedin_url: data.linkedinUrl || null,
        portfolio_url: data.portfolioUrl || null,
        bio: data.bio,
        previous_projects: data.previousProjects,
        previous_hackathons: data.previousHackathons,
        onboarding_completed: true,
      },
      { onConflict: "id" }
    ),
    skillSlugs.length > 0
      ? supabase
          .from("skills")
          .upsert(
            skillSlugs.map((s) => ({
              name: s.name,
              slug: s.slug,
              category: s.category,
            })),
            { onConflict: "slug", ignoreDuplicates: true }
          )
      : Promise.resolve({ error: null }),
    interestSlugs.length > 0
      ? supabase
          .from("interests")
          .upsert(
            interestSlugs.map((i) => ({ name: i.name, slug: i.slug })),
            { onConflict: "slug", ignoreDuplicates: true }
          )
      : Promise.resolve({ error: null }),
  ]);

  if (profileRes.error) {
    return { ok: false, message: profileRes.error.message };
  }
  if (skillsUpsertRes.error) {
    return { ok: false, message: skillsUpsertRes.error.message };
  }
  if (interestsUpsertRes.error) {
    return { ok: false, message: interestsUpsertRes.error.message };
  }

  // Fetch matching IDs + clear existing links in parallel
  const [{ data: skillRecords }, { data: interestRecords }] = await Promise.all([
    skillSlugs.length > 0
      ? supabase
          .from("skills")
          .select("id, slug")
          .in(
            "slug",
            skillSlugs.map((s) => s.slug)
          )
      : Promise.resolve({ data: [] }),
    interestSlugs.length > 0
      ? supabase
          .from("interests")
          .select("id, slug")
          .in(
            "slug",
            interestSlugs.map((i) => i.slug)
          )
      : Promise.resolve({ data: [] }),
    supabase.from("user_skills").delete().eq("user_id", user.id),
    supabase.from("user_interests").delete().eq("user_id", user.id),
  ]);

  const skillIdBySlug = new Map<string, string>(
    (skillRecords ?? []).map((r) => [r.slug as string, r.id as string])
  );
  const interestIdBySlug = new Map<string, string>(
    (interestRecords ?? []).map((r) => [r.slug as string, r.id as string])
  );

  const userSkillInserts = skillSlugs
    .map((s) => {
      const skillId = skillIdBySlug.get(s.slug);
      if (!skillId) return null;
      return {
        user_id: user.id,
        skill_id: skillId,
        proficiency: s.proficiency,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const userInterestInserts = interestSlugs
    .map((i) => {
      const interestId = interestIdBySlug.get(i.slug);
      if (!interestId) return null;
      return {
        user_id: user.id,
        interest_id: interestId,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [usInsertRes, uiInsertRes] = await Promise.all([
    userSkillInserts.length > 0
      ? supabase.from("user_skills").insert(userSkillInserts)
      : Promise.resolve({ error: null }),
    userInterestInserts.length > 0
      ? supabase.from("user_interests").insert(userInterestInserts)
      : Promise.resolve({ error: null }),
  ]);

  if (usInsertRes.error) {
    return { ok: false, message: usInsertRes.error.message };
  }
  if (uiInsertRes.error) {
    return { ok: false, message: uiInsertRes.error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/onboarding");
  revalidatePath("/settings");
  revalidatePath(`/profile/${user.id}`);

  return { ok: true, message: "Profile saved successfully." };
}

export async function updateAvatarUrlAction(
  avatarUrl: string
): Promise<{ ok: boolean; message: string }> {
  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    return { ok: false, message: "Unauthorized." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ avatar_url: avatarUrl })
    .eq("id", user.id);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/dashboard");
  revalidatePath("/settings");
  revalidatePath(`/profile/${user.id}`);

  return { ok: true, message: "Avatar updated." };
}
