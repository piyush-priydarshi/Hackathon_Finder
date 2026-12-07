"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  Plus,
  Trash2,
  Upload,
  UserCheck,
} from "lucide-react";
import { createClient as createBrowserSupabase } from "@/lib/supabase/client";
import {
  saveBuilderProfileAction,
  updateAvatarUrlAction,
} from "@/features/profiles/actions";
import type {
  AvailabilityType,
  BuilderProfileFull,
  ExperienceLevel,
  HackathonEntry,
  Interest,
  ProjectEntry,
  Skill,
  SkillCategory,
  SkillProficiency,
  UserType,
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

const USER_TYPES: Array<{ value: UserType; label: string }> = [
  { value: "college_student", label: "College Student" },
  { value: "university_student", label: "University Student" },
  { value: "recent_grad", label: "Recent Graduate" },
  { value: "independent_dev", label: "Independent Developer" },
  { value: "other", label: "Other Builder" },
];

const EXPERIENCE_LEVELS: Array<{ value: ExperienceLevel; label: string }> = [
  { value: "beginner", label: "Beginner (0–1 hackathons)" },
  { value: "intermediate", label: "Intermediate (2–4 hackathons)" },
  { value: "advanced", label: "Advanced (5+ hackathons)" },
  { value: "veteran", label: "Veteran / Multi-Winner" },
];

const AVAILABILITY_OPTIONS: Array<{ value: AvailabilityType; label: string }> =
  [
    { value: "weekends", label: "Weekends" },
    { value: "evenings_weekends", label: "Evenings & Weekends" },
    { value: "full_time_sprint", label: "Full-Time Sprint" },
    { value: "flexible", label: "Flexible Schedule" },
  ];

const ROLE_OPTIONS = [
  "Frontend Engineer",
  "Backend Engineer",
  "Full-Stack Engineer",
  "AI / ML Engineer",
  "Mobile Developer",
  "UI/UX Designer",
  "Product & Pitch",
  "DevOps / Cloud",
  "Hardware / IoT",
];

interface OnboardingWizardProps {
  userId: string;
  initialProfile: BuilderProfileFull | null;
  catalogSkills: Skill[];
  catalogInterests: Interest[];
  mode: "onboarding" | "settings";
}

export function OnboardingWizard({
  userId,
  initialProfile,
  catalogSkills,
  catalogInterests,
  mode,
}: OnboardingWizardProps) {
  const router = useRouter();

  const [fullName, setFullName] = useState(initialProfile?.full_name ?? "");
  const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatar_url ?? "");
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [userType, setUserType] = useState<UserType>(
    initialProfile?.user_type ?? "college_student"
  );
  const [collegeName, setCollegeName] = useState(
    initialProfile?.college_name ?? ""
  );
  const [degree, setDegree] = useState(initialProfile?.degree ?? "");
  const [department, setDepartment] = useState(
    initialProfile?.department ?? ""
  );
  const [yearOfStudy, setYearOfStudy] = useState(
    initialProfile?.year_of_study ?? ""
  );
  const [country, setCountry] = useState(initialProfile?.country ?? "");
  const [stateRegion, setStateRegion] = useState(initialProfile?.state ?? "");
  const [city, setCity] = useState(initialProfile?.city ?? "");

  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    initialProfile?.experience_level ?? "intermediate"
  );
  const [availability, setAvailability] = useState<AvailabilityType>(
    initialProfile?.availability ?? "weekends"
  );
  const [preferredRoles, setPreferredRoles] = useState<string[]>(
    initialProfile?.preferred_roles ?? []
  );
  const [lookingForTeam, setLookingForTeam] = useState(
    initialProfile?.looking_for_team ?? true
  );
  const [lookingForTeammates, setLookingForTeammates] = useState(
    initialProfile?.looking_for_teammates ?? false
  );

  const [selectedSkills, setSelectedSkills] = useState<
    Array<{
      name: string;
      category: SkillCategory;
      proficiency: SkillProficiency;
    }>
  >(
    initialProfile?.skills.map((s) => ({
      name: s.name,
      category: s.category,
      proficiency: s.proficiency,
    })) ?? []
  );

  const [customSkillName, setCustomSkillName] = useState("");
  const [customSkillCategory, setCustomSkillCategory] =
    useState<SkillCategory>("technical");

  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    initialProfile?.interests.map((i) => i.name) ?? []
  );
  const [customInterest, setCustomInterest] = useState("");

  const [bio, setBio] = useState(initialProfile?.bio ?? "");
  const [githubUrl, setGithubUrl] = useState(initialProfile?.github_url ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(
    initialProfile?.linkedin_url ?? ""
  );
  const [portfolioUrl, setPortfolioUrl] = useState(
    initialProfile?.portfolio_url ?? ""
  );

  const [previousProjects, setPreviousProjects] = useState<ProjectEntry[]>(
    initialProfile?.previous_projects ?? []
  );
  const [previousHackathons, setPreviousHackathons] = useState<
    HackathonEntry[]
  >(initialProfile?.previous_hackathons ?? []);

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const toggleRole = (role: string) => {
    setPreferredRoles((prev) =>
      prev.includes(role)
        ? prev.filter((r) => r !== role)
        : prev.length < 6
          ? [...prev, role]
          : prev
    );
  };

  const toggleSkill = (name: string, category: SkillCategory) => {
    setSelectedSkills((prev) => {
      const exists = prev.some(
        (s) => s.name.toLowerCase() === name.toLowerCase()
      );
      if (exists) {
        return prev.filter((s) => s.name.toLowerCase() !== name.toLowerCase());
      }
      if (prev.length >= 25) return prev;
      return [...prev, { name, category, proficiency: "intermediate" }];
    });
  };

  const addCustomSkill = () => {
    const trimmed = customSkillName.trim();
    if (!trimmed) return;
    if (
      !selectedSkills.some(
        (s) => s.name.toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      setSelectedSkills((prev) => [
        ...prev,
        {
          name: trimmed,
          category: customSkillCategory,
          proficiency: "intermediate",
        },
      ]);
    }
    setCustomSkillName("");
  };

  const updateSkillProficiency = (
    name: string,
    proficiency: SkillProficiency
  ) => {
    setSelectedSkills((prev) =>
      prev.map((s) => (s.name === name ? { ...s, proficiency } : s))
    );
  };

  const toggleInterest = (name: string) => {
    setSelectedInterests((prev) =>
      prev.includes(name)
        ? prev.filter((i) => i !== name)
        : prev.length < 12
          ? [...prev, name]
          : prev
    );
  };

  const addCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (
      !selectedInterests.some(
        (i) => i.toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      setSelectedInterests((prev) => [...prev, trimmed]);
    }
    setCustomInterest("");
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setFeedback({
        type: "error",
        text: "Avatar must be PNG, JPEG, or WebP.",
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFeedback({
        type: "error",
        text: "Avatar must be 5 MB or smaller.",
      });
      return;
    }

    setUploadingAvatar(true);
    setFeedback(null);

    try {
      const supabase = createBrowserSupabase();
      const ext = file.name.split(".").pop() || "png";
      const filePath = `${userId}/avatar-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        setFeedback({ type: "error", text: uploadError.message });
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("avatars").getPublicUrl(filePath);

      const saved = await updateAvatarUrlAction(publicUrl);
      if (!saved.ok) {
        setFeedback({ type: "error", text: saved.message });
        return;
      }

      setAvatarUrl(publicUrl);
      setFeedback({ type: "success", text: "Profile photo uploaded." });
    } catch {
      setFeedback({ type: "error", text: "Failed to upload avatar." });
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const res = await saveBuilderProfileAction({
      fullName,
      userType,
      collegeName,
      degree,
      department,
      yearOfStudy,
      country,
      state: stateRegion,
      city,
      experienceLevel,
      preferredRoles,
      availability,
      lookingForTeam,
      lookingForTeammates,
      githubUrl,
      linkedinUrl,
      portfolioUrl,
      bio,
      selectedSkills,
      selectedInterests,
      previousProjects: previousProjects
        .filter((p) => p.title.trim() && p.description.trim())
        .map((p) => ({
          title: p.title,
          description: p.description,
          tech_stack: p.tech_stack ?? "",
          link: p.link ?? "",
        })),
      previousHackathons: previousHackathons
        .filter((h) => h.name.trim() && h.role.trim())
        .map((h) => ({
          name: h.name,
          role: h.role,
          outcome: h.outcome ?? "",
          year: h.year ?? "",
        })),
    });

    setSubmitting(false);

    if (!res.ok) {
      setFeedback({ type: "error", text: res.message });
      return;
    }

    if (mode === "onboarding") {
      router.push("/dashboard");
      router.refresh();
      return;
    }

    setFeedback({ type: "success", text: res.message });
    router.refresh();
  };

  const technicalCatalog = catalogSkills.filter(
    (s) => s.category === "technical"
  );
  const nonTechnicalCatalog = catalogSkills.filter(
    (s) => s.category === "non_technical"
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {feedback && (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium",
            feedback.type === "error"
              ? "border-[#E51B2B]/50 bg-[#E51B2B]/10 text-white"
              : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
          )}
        >
          {feedback.type === "success" && (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Section 1: Identity, Education & Location */}
      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h2 className="font-display text-lg font-bold text-white">
          1. Identity, Institution &amp; Location
        </h2>
        <p className="mt-1 text-xs text-[#A0A0A0]">
          Open to everyone — enter your college for campus-wise discovery, or
          select Independent Developer.
        </p>

        {/* Avatar Upload */}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={fullName || "Builder avatar"}
              width={64}
              height={64}
              className="h-16 w-16 rounded-2xl border border-white/15 object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E51B2B]/40 bg-[#171717] text-[#E51B2B]">
              <UserCheck className="h-7 w-7" />
            </div>
          )}
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#E51B2B]">
              {uploadingAvatar ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5 text-[#E51B2B]" />
              )}
              <span>
                {uploadingAvatar ? "Uploading..." : "Upload Profile Picture"}
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </label>
            <p className="mt-1.5 text-[11px] text-[#A0A0A0]">
              PNG, JPG, or WebP up to 5 MB.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-white/85">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Aarav Mehta"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Builder Category *
            </label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value as UserType)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            >
              {USER_TYPES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              College / University
            </label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              placeholder="e.g. NIT Trichy, MIT (leave blank if independent)"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Degree
            </label>
            <input
              type="text"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g. B.Tech, B.S., M.Sc."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Department / Major
            </label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="e.g. Computer Science, Design"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Year of Study / Graduation
            </label>
            <input
              type="text"
              value={yearOfStudy}
              onChange={(e) => setYearOfStudy(e.target.value)}
              placeholder="e.g. 3rd Year, 2025 Grad"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Country *
            </label>
            <input
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. India, United States, Canada"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-white/85">
                State / Province
              </label>
              <input
                type="text"
                value={stateRegion}
                onChange={(e) => setStateRegion(e.target.value)}
                placeholder="State"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-white/85">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Roles, Availability & Team Intent */}
      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h2 className="font-display text-lg font-bold text-white">
          2. Roles, Experience &amp; Availability
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-white/85">
              Hackathon Experience Level *
            </label>
            <select
              value={experienceLevel}
              onChange={(e) =>
                setExperienceLevel(e.target.value as ExperienceLevel)
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            >
              {EXPERIENCE_LEVELS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85">
              Sprint Availability *
            </label>
            <select
              value={availability}
              onChange={(e) =>
                setAvailability(e.target.value as AvailabilityType)
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
            >
              {AVAILABILITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium text-white/85">
            Preferred Team Roles * (pick 1–6)
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {ROLE_OPTIONS.map((role) => {
              const active = preferredRoles.includes(role);
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => toggleRole(role)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "border-[#E51B2B] bg-[#E51B2B] text-white"
                      : "border-white/15 bg-[#171717] text-[#A0A0A0] hover:text-white"
                  )}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-5">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-white">
            <input
              type="checkbox"
              checked={lookingForTeam}
              onChange={(e) => setLookingForTeam(e.target.checked)}
              className="h-4 w-4 rounded accent-[#E51B2B]"
            />
            <span>I am looking for a team to join</span>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-white">
            <input
              type="checkbox"
              checked={lookingForTeammates}
              onChange={(e) => setLookingForTeammates(e.target.checked)}
              className="h-4 w-4 rounded accent-[#E51B2B]"
            />
            <span>I am recruiting teammates for my team</span>
          </label>
        </div>
      </section>

      {/* Section 3: Skills & Interests */}
      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h2 className="font-display text-lg font-bold text-white">
          3. Technical, Non-Technical Skills &amp; Domains
        </h2>

        {/* Technical Skills */}
        <div className="mt-5">
          <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">
            Technical Skills
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {technicalCatalog.map((skill) => {
              const active = selectedSkills.some(
                (s) => s.name.toLowerCase() === skill.name.toLowerCase()
              );
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => toggleSkill(skill.name, "technical")}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                    active
                      ? "border-[#E51B2B] bg-[#E51B2B]/20 text-white"
                      : "border-white/10 bg-[#171717] text-[#A0A0A0] hover:text-white"
                  )}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Non-Technical Skills */}
        <div className="mt-6">
          <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">
            Design, Product &amp; Non-Technical Skills
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {nonTechnicalCatalog.map((skill) => {
              const active = selectedSkills.some(
                (s) => s.name.toLowerCase() === skill.name.toLowerCase()
              );
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => toggleSkill(skill.name, "non_technical")}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs transition-colors",
                    active
                      ? "border-[#E51B2B] bg-[#E51B2B]/20 text-white"
                      : "border-white/10 bg-[#171717] text-[#A0A0A0] hover:text-white"
                  )}
                >
                  {skill.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add Custom Skill */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={customSkillName}
            onChange={(e) => setCustomSkillName(e.target.value)}
            placeholder="Add custom skill (e.g. Svelte, Solidity)"
            className="min-h-[44px] w-full flex-1 rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2 text-xs text-white focus:border-[#E51B2B] focus:outline-none sm:min-w-[200px]"
          />
          <div className="flex gap-2">
            <select
              value={customSkillCategory}
              onChange={(e) =>
                setCustomSkillCategory(e.target.value as SkillCategory)
              }
              className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-[#171717] px-3 py-2 text-xs text-white sm:flex-none"
            >
              <option value="technical">Technical</option>
              <option value="non_technical">Non-Technical</option>
            </select>
            <button
              type="button"
              onClick={addCustomSkill}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:border-[#E51B2B]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E51B2B]" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Selected Skills Proficiency */}
        {selectedSkills.length > 0 && (
          <div className="mt-5 rounded-xl border border-white/10 bg-[#0d0d0d] p-4">
            <p className="text-xs font-medium text-white/80">
              Selected Skills ({selectedSkills.length}/25) — Set proficiency:
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {selectedSkills.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-[#171717] px-3 py-2 text-xs"
                >
                  <span className="font-medium text-white">{s.name}</span>
                  <div className="flex items-center gap-2">
                    <select
                      value={s.proficiency}
                      onChange={(e) =>
                        updateSkillProficiency(
                          s.name,
                          e.target.value as SkillProficiency
                        )
                      }
                      className="rounded border border-white/10 bg-[#0d0d0d] px-2 py-1 text-[11px] text-white"
                    >
                      <option value="learning">Learning</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => toggleSkill(s.name, s.category)}
                      aria-label={`Remove ${s.name}`}
                      className="text-[#A0A0A0] hover:text-[#E51B2B]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interests & Domains */}
        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">
            Interests &amp; Domains *
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {catalogInterests.map((item) => {
              const active = selectedInterests.includes(item.name);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleInterest(item.name)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                    active
                      ? "border-[#E51B2B] bg-[#E51B2B] text-white"
                      : "border-white/10 bg-[#171717] text-[#A0A0A0] hover:text-white"
                  )}
                >
                  {item.name}
                </button>
              );
            })}
            {selectedInterests
              .filter(
                (name) => !catalogInterests.some((c) => c.name === name)
              )
              .map((custom) => (
                <button
                  key={custom}
                  type="button"
                  onClick={() => toggleInterest(custom)}
                  className="rounded-full border border-[#E51B2B] bg-[#E51B2B] px-3.5 py-1.5 text-xs text-white"
                >
                  {custom}
                </button>
              ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={customInterest}
              onChange={(e) => setCustomInterest(e.target.value)}
              placeholder="Add custom domain (e.g. BioTech)"
              className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2 text-xs text-white focus:border-[#E51B2B] focus:outline-none"
            />
            <button
              type="button"
              onClick={addCustomInterest}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#171717] px-4 py-2 text-xs font-semibold text-white hover:border-[#E51B2B]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E51B2B]" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Bio, Links, Projects & Hackathons */}
      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
        <h2 className="font-display text-lg font-bold text-white">
          4. Introduction, Links &amp; Past Experience
        </h2>

        <div className="mt-4">
          <label className="block text-xs font-medium text-white/85">
            Personal Introduction * (min 20 characters)
          </label>
          <textarea
            rows={3}
            required
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Share what you enjoy building, your hackathon goals, and what kind of teammates you work best with..."
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white focus:border-[#E51B2B] focus:outline-none"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-white/85">
              GitHub URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2 text-xs text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/85">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/username"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2 text-xs text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/85">
              Portfolio URL
            </label>
            <input
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://yoursite.dev"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2 text-xs text-white focus:border-[#E51B2B] focus:outline-none"
            />
          </div>
        </div>

        {/* Previous Projects */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-white/75 uppercase">
              Previous Projects
            </p>
            <button
              type="button"
              onClick={() =>
                setPreviousProjects((prev) => [
                  ...prev,
                  { title: "", description: "", tech_stack: "", link: "" },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E51B2B] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="mt-3 space-y-3">
            {previousProjects.map((proj, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#171717] p-4 sm:grid-cols-2"
              >
                <input
                  type="text"
                  value={proj.title}
                  onChange={(e) =>
                    setPreviousProjects((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, title: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Project Title"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={proj.tech_stack}
                  onChange={(e) =>
                    setPreviousProjects((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, tech_stack: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Tech Stack (e.g. Next.js, Supabase)"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={proj.description}
                  onChange={(e) =>
                    setPreviousProjects((prev) =>
                      prev.map((p, i) =>
                        i === idx ? { ...p, description: e.target.value } : p
                      )
                    )
                  }
                  placeholder="Short description of what you built"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white sm:col-span-2"
                />
                <div className="flex items-center gap-2 sm:col-span-2">
                  <input
                    type="url"
                    value={proj.link ?? ""}
                    onChange={(e) =>
                      setPreviousProjects((prev) =>
                        prev.map((p, i) =>
                          i === idx ? { ...p, link: e.target.value } : p
                        )
                      )
                    }
                    placeholder="Repository or Demo URL (optional)"
                    className="flex-1 rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPreviousProjects((prev) =>
                        prev.filter((_, i) => i !== idx)
                      )
                    }
                    className="rounded-lg border border-white/10 p-2 text-[#A0A0A0] hover:text-[#E51B2B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Hackathons */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-wider text-white/75 uppercase">
              Previous Hackathons
            </p>
            <button
              type="button"
              onClick={() =>
                setPreviousHackathons((prev) => [
                  ...prev,
                  { name: "", role: "", outcome: "", year: "" },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E51B2B] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Hackathon</span>
            </button>
          </div>

          <div className="mt-3 space-y-3">
            {previousHackathons.map((hack, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/10 bg-[#171717] p-4 sm:grid-cols-4"
              >
                <input
                  type="text"
                  value={hack.name}
                  onChange={(e) =>
                    setPreviousHackathons((prev) =>
                      prev.map((h, i) =>
                        i === idx ? { ...h, name: e.target.value } : h
                      )
                    )
                  }
                  placeholder="Hackathon Name"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={hack.role}
                  onChange={(e) =>
                    setPreviousHackathons((prev) =>
                      prev.map((h, i) =>
                        i === idx ? { ...h, role: e.target.value } : h
                      )
                    )
                  }
                  placeholder="Your Role"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={hack.outcome ?? ""}
                  onChange={(e) =>
                    setPreviousHackathons((prev) =>
                      prev.map((h, i) =>
                        i === idx ? { ...h, outcome: e.target.value } : h
                      )
                    )
                  }
                  placeholder="Outcome (e.g. Finalist)"
                  className="rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={hack.year ?? ""}
                    onChange={(e) =>
                      setPreviousHackathons((prev) =>
                        prev.map((h, i) =>
                          i === idx ? { ...h, year: e.target.value } : h
                        )
                      )
                    }
                    placeholder="Year"
                    className="w-full rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPreviousHackathons((prev) =>
                        prev.filter((_, i) => i !== idx)
                      )
                    }
                    className="rounded-lg border border-white/10 p-2 text-[#A0A0A0] hover:text-[#E51B2B]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-full bg-[#E51B2B] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.7)] transition-colors hover:bg-[#cc1726] disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {mode === "onboarding"
              ? "Complete Onboarding & Enter Dashboard"
              : "Save Profile Changes"}
          </span>
        </button>
      </div>
    </form>
  );
}
