import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  BuilderProfileFull,
  Interest,
  Profile,
  Skill,
  SkillCategory,
  SkillProficiency,
} from "@/types/database";

const PROFILE_COLUMNS =
  "id, full_name, avatar_url, user_type, college_name, college_normalized, degree, department, year_of_study, country, state, city, experience_level, preferred_roles, availability, looking_for_team, looking_for_teammates, github_url, linkedin_url, portfolio_url, previous_projects, previous_hackathons, bio, onboarding_completed, is_sample, created_at, updated_at";

export async function getFullBuilderProfile(
  supabase: SupabaseClient,
  userId: string
): Promise<BuilderProfileFull | null> {
  const [{ data: profile }, { data: skillRows }, { data: interestRows }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select(PROFILE_COLUMNS)
        .eq("id", userId)
        .maybeSingle(),
      supabase
        .from("user_skills")
        .select("proficiency, skill:skills(id, name, category)")
        .eq("user_id", userId),
      supabase
        .from("user_interests")
        .select("interest:interests(id, name)")
        .eq("user_id", userId),
    ]);

  if (!profile) return null;

  const base = profile as Profile;

  const skills = (skillRows ?? [])
    .map((row) => {
      const s = Array.isArray(row.skill) ? row.skill[0] : row.skill;
      if (!s) return null;
      return {
        id: s.id as string,
        name: s.name as string,
        category: s.category as SkillCategory,
        proficiency: row.proficiency as SkillProficiency,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const interests = (interestRows ?? [])
    .map((row) => {
      const item = Array.isArray(row.interest) ? row.interest[0] : row.interest;
      if (!item) return null;
      return {
        id: item.id as string,
        name: item.name as string,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return {
    ...base,
    preferred_roles: base.preferred_roles ?? [],
    previous_projects: Array.isArray(base.previous_projects)
      ? base.previous_projects
      : [],
    previous_hackathons: Array.isArray(base.previous_hackathons)
      ? base.previous_hackathons
      : [],
    skills,
    interests,
  };
}

export async function getCatalogSkillsAndInterests(
  supabase: SupabaseClient
): Promise<{ skills: Skill[]; interests: Interest[] }> {
  const [{ data: skillsData }, { data: interestsData }] = await Promise.all([
    supabase
      .from("skills")
      .select("id, name, slug, category, created_at")
      .order("name", { ascending: true })
      .limit(100),
    supabase
      .from("interests")
      .select("id, name, slug, created_at")
      .order("name", { ascending: true })
      .limit(60),
  ]);

  return {
    skills: (skillsData ?? []) as Skill[],
    interests: (interestsData ?? []) as Interest[],
  };
}

export function computeProfileCompletion(profile: BuilderProfileFull): {
  percentage: number;
  missing: string[];
} {
  const checks: Array<{ label: string; ok: boolean; weight: number }> = [
    { label: "Full name", ok: Boolean(profile.full_name?.trim()), weight: 10 },
    {
      label: "College or builder background",
      ok:
        profile.user_type === "independent_dev" ||
        profile.user_type === "other" ||
        Boolean(profile.college_name?.trim()),
      weight: 15,
    },
    { label: "Location (country)", ok: Boolean(profile.country?.trim()), weight: 10 },
    {
      label: "Personal bio",
      ok: Boolean(profile.bio && profile.bio.trim().length >= 20),
      weight: 15,
    },
    {
      label: "Preferred team roles",
      ok: profile.preferred_roles.length > 0,
      weight: 15,
    },
    { label: "Skills", ok: profile.skills.length > 0, weight: 15 },
    {
      label: "Interests & domains",
      ok: profile.interests.length > 0,
      weight: 10,
    },
    {
      label: "GitHub, LinkedIn, or Portfolio link",
      ok: Boolean(
        profile.github_url || profile.linkedin_url || profile.portfolio_url
      ),
      weight: 10,
    },
  ];

  const earned = checks.reduce((sum, c) => (c.ok ? sum + c.weight : sum), 0);
  const missing = checks.filter((c) => !c.ok).map((c) => c.label);

  return { percentage: earned, missing };
}
