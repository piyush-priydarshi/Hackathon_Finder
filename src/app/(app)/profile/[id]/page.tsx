import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import {
  Briefcase,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  Settings,
  Trophy,
} from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import { getFullBuilderProfile } from "@/features/profiles/queries";

const USER_TYPE_LABELS: Record<string, string> = {
  college_student: "College Student",
  university_student: "University Student",
  recent_grad: "Recent Graduate",
  independent_dev: "Independent Developer",
  other: "Builder",
};

const AVAILABILITY_LABELS: Record<string, string> = {
  weekends: "Weekends",
  evenings_weekends: "Evenings & Weekends",
  full_time_sprint: "Full-Time Sprint",
  flexible: "Flexible Schedule",
};

function ProfileSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 animate-pulse">
      <div className="h-48 rounded-2xl border border-white/10 bg-[#111111]" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="h-64 rounded-2xl border border-white/10 bg-[#111111] lg:col-span-6" />
        <div className="h-64 rounded-2xl border border-white/10 bg-[#111111] lg:col-span-6" />
      </div>
    </div>
  );
}

async function ProfileContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    redirect("/login?setup=required");
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    redirect(`/login?redirectTo=/profile/${id}`);
  }

  const profile = await getFullBuilderProfile(supabase, id);
  if (!profile) {
    notFound();
  }

  const isOwnProfile = user.id === profile.id;
  const techSkills = profile.skills.filter((s) => s.category === "technical");
  const nonTechSkills = profile.skills.filter(
    (s) => s.category === "non_technical"
  );

  const initials = profile.full_name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#111111] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex flex-wrap items-start gap-5">
            {profile.avatar_url ? (
              <Image
                src={profile.avatar_url}
                alt={profile.full_name}
                width={80}
                height={80}
                className="h-20 w-20 rounded-2xl border border-white/15 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E51B2B]/40 bg-[#080808] font-display text-2xl font-bold text-[#E51B2B]">
                {initials || "HF"}
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-3xl font-bold text-white">
                  {profile.full_name}
                </h1>
                <span className="rounded-full border border-white/15 bg-[#171717] px-3 py-0.5 text-xs text-white/85">
                  {USER_TYPE_LABELS[profile.user_type] ?? "Builder"}
                </span>
                {profile.looking_for_team && (
                  <span className="rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/15 px-3 py-0.5 text-xs font-semibold text-[#E51B2B]">
                    Looking for Team
                  </span>
                )}
                {profile.looking_for_teammates && (
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-white">
                    Recruiting Teammates
                  </span>
                )}
              </div>

              <div className="mt-3 space-y-1.5 text-sm text-[#A0A0A0]">
                {profile.college_name && (
                  <p className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[#E51B2B]" />
                    <span>
                      {profile.college_name}
                      {profile.degree ? ` · ${profile.degree}` : ""}
                      {profile.department ? ` (${profile.department})` : ""}
                      {profile.year_of_study
                        ? ` · ${profile.year_of_study}`
                        : ""}
                    </span>
                  </p>
                )}

                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-white/60" />
                  <span>
                    {[profile.city, profile.state, profile.country]
                      .filter(Boolean)
                      .join(", ") || "Location not set"}
                  </span>
                </p>

                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-white/60" />
                  <span>
                    Availability:{" "}
                    {AVAILABILITY_LABELS[profile.availability] ??
                      profile.availability}{" "}
                    · Experience: {profile.experience_level}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {isOwnProfile && (
            <Link
              href="/settings"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E51B2B]"
            >
              <Settings className="h-3.5 w-3.5 text-[#E51B2B]" />
              <span>Edit Profile</span>
            </Link>
          )}
        </div>

        {profile.bio && (
          <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/85">
            {profile.bio}
          </p>
        )}

        {(profile.github_url ||
          profile.linkedin_url ||
          profile.portfolio_url) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#E51B2B]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[#E51B2B]" />
              </a>
            )}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#E51B2B]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-[#E51B2B]" />
              </a>
            )}
            {profile.portfolio_url && (
              <a
                href={profile.portfolio_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#171717] px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#E51B2B]"
              >
                <span>Portfolio</span>
                <ExternalLink className="h-3 w-3 text-[#E51B2B]" />
              </a>
            )}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#111111] p-6 lg:col-span-6">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Preferred Team Roles
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.preferred_roles.length === 0 ? (
                <p className="text-xs text-[#A0A0A0]">No roles listed.</p>
              ) : (
                profile.preferred_roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/10 px-3 py-1 text-xs font-medium text-white"
                  >
                    {role}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="border-t border-white/10 pt-5">
            <h2 className="font-display text-lg font-bold text-white">
              Technical Skills
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {techSkills.length === 0 ? (
                <p className="text-xs text-[#A0A0A0]">
                  No technical skills added yet.
                </p>
              ) : (
                techSkills.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-lg border border-white/10 bg-[#171717] px-3 py-1 font-mono text-xs text-white"
                  >
                    {s.name}{" "}
                    <span className="text-[10px] text-[#A0A0A0]">
                      · {s.proficiency}
                    </span>
                  </span>
                ))
              )}
            </div>
          </div>

          {nonTechSkills.length > 0 && (
            <div className="border-t border-white/10 pt-5">
              <h2 className="font-display text-lg font-bold text-white">
                Product, Design &amp; Non-Technical Skills
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {nonTechSkills.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-lg border border-white/10 bg-[#171717] px-3 py-1 text-xs text-white"
                  >
                    {s.name}{" "}
                    <span className="text-[10px] text-[#A0A0A0]">
                      · {s.proficiency}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-white/10 pt-5">
            <h2 className="font-display text-lg font-bold text-white">
              Interests &amp; Domains
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.interests.length === 0 ? (
                <p className="text-xs text-[#A0A0A0]">No domains selected.</p>
              ) : (
                profile.interests.map((interest) => (
                  <span
                    key={interest.id}
                    className="rounded-full border border-white/10 bg-[#171717] px-3 py-1 text-xs text-white/90"
                  >
                    {interest.name}
                  </span>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#111111] p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#E51B2B]" />
              <h2 className="font-display text-lg font-bold text-white">
                Previous Projects
              </h2>
            </div>
            {profile.previous_projects.length === 0 ? (
              <p className="mt-3 text-xs text-[#A0A0A0]">
                No previous projects listed yet.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {profile.previous_projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/10 bg-[#171717] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">
                        {proj.title}
                      </p>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#E51B2B] hover:underline"
                        >
                          View
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#A0A0A0]">
                      {proj.description}
                    </p>
                    {proj.tech_stack && (
                      <p className="mt-2 font-mono text-[11px] text-white/75">
                        {proj.tech_stack}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-[#E51B2B]" />
              <h2 className="font-display text-lg font-bold text-white">
                Hackathon History
              </h2>
            </div>
            {profile.previous_hackathons.length === 0 ? (
              <p className="mt-3 text-xs text-[#A0A0A0]">
                No past hackathons listed yet.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {profile.previous_hackathons.map((hack, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-white">{hack.name}</p>
                      <p className="text-[#A0A0A0]">
                        {hack.role}
                        {hack.year ? ` · ${hack.year}` : ""}
                      </p>
                    </div>
                    {hack.outcome && (
                      <span className="rounded-full border border-[#E51B2B]/35 bg-[#E51B2B]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#E51B2B]">
                        {hack.outcome}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function ProfileDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <ProfileContent params={params} />
    </Suspense>
  );
}
