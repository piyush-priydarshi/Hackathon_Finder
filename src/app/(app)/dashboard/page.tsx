import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Compass,
  MailCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import {
  computeProfileCompletion,
  getFullBuilderProfile,
} from "@/features/profiles/queries";
import { DashboardSkeleton } from "@/app/(app)/dashboard/loading";

async function DashboardContent() {
  await connection();

  if (!isSupabaseConfigured()) {
    redirect("/login?setup=required");
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    redirect("/login?redirectTo=/dashboard");
  }

  // Run profile + all dashboard queries in a single parallel roundtrip
  const [
    profile,
    { count: pendingConnectionsCount },
    { count: pendingInvitesCount },
    { data: myTeamsRows },
    { data: hackathonsData },
    { data: notificationsData },
  ] = await Promise.all([
    getFullBuilderProfile(supabase, user.id),
    supabase
      .from("connections")
      .select("id", { count: "exact", head: true })
      .eq("recipient_id", user.id)
      .eq("status", "pending"),
    supabase
      .from("team_invitations")
      .select("id", { count: "exact", head: true })
      .eq("invitee_id", user.id)
      .eq("status", "pending"),
    supabase
      .from("team_members")
      .select("role, is_leader, team:teams(id, name, open_positions, status)")
      .eq("user_id", user.id)
      .limit(5),
    supabase
      .from("hackathons")
      .select("id, title, mode, location, start_date, is_sample")
      .order("start_date", { ascending: true })
      .limit(3),
    supabase
      .from("notifications")
      .select("id, title, body, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  if (!profile || !profile.onboarding_completed) {
    redirect("/onboarding");
  }

  const completion = computeProfileCompletion(profile);

  const myTeams = (myTeamsRows ?? [])
    .map((row) => {
      const team = Array.isArray(row.team) ? row.team[0] : row.team;
      if (!team) return null;
      return {
        id: team.id as string,
        name: team.name as string,
        open_positions: team.open_positions as number,
        status: team.status as string,
        role: row.role as string,
      };
    })
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const hackathons = (hackathonsData ?? []) as Array<{
    id: string;
    title: string;
    mode: string;
    location: string | null;
    start_date: string;
    is_sample: boolean;
  }>;

  const notifications = (notificationsData ?? []) as Array<{
    id: string;
    title: string;
    body: string | null;
    created_at: string;
  }>;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#111111] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="font-mono text-xs tracking-wider text-[#E51B2B] uppercase">
            Builder Command Center
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Welcome back, {profile.full_name}
          </h1>
          <p className="mt-1.5 text-sm text-[#A0A0A0]">
            {profile.college_name ? `${profile.college_name} · ` : ""}
            {profile.preferred_roles.slice(0, 3).join(", ") || "Builder"} ·{" "}
            {profile.looking_for_team
              ? "Looking for a Team"
              : profile.looking_for_teammates
                ? "Recruiting Teammates"
                : "Active Builder"}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 rounded-full bg-[#E51B2B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#cc1726]"
          >
            <Compass className="h-4 w-4" />
            <span>Discover Teammates</span>
          </Link>
          <Link
            href="/teams/new"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#E51B2B]"
          >
            <Users className="h-4 w-4 text-[#E51B2B]" />
            <span>Create Team</span>
          </Link>
        </div>
      </section>

      {/* Live Database Metrics Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#111111] p-5">
          <p className="text-xs text-[#A0A0A0]">Profile Completion</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#E51B2B]">
            {completion.percentage}%
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#E51B2B]"
              style={{ width: `${completion.percentage}%` }}
            />
          </div>
        </div>

        <Link
          href="/connections"
          className="rounded-2xl border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#E51B2B]/45"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0A0A0]">Pending Connections</p>
            <UserPlus className="h-4 w-4 text-[#E51B2B]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">
            {pendingConnectionsCount ?? 0}
          </p>
          <p className="mt-2 text-xs text-[#A0A0A0]">Incoming requests</p>
        </Link>

        <Link
          href="/invitations"
          className="rounded-2xl border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#E51B2B]/45"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0A0A0]">Team Invitations</p>
            <MailCheck className="h-4 w-4 text-[#E51B2B]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">
            {pendingInvitesCount ?? 0}
          </p>
          <p className="mt-2 text-xs text-[#A0A0A0]">Awaiting response</p>
        </Link>

        <div className="rounded-2xl border border-white/10 bg-[#111111] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A0A0A0]">Your Teams</p>
            <Users className="h-4 w-4 text-[#E51B2B]" />
          </div>
          <p className="mt-2 font-display text-3xl font-bold text-white">
            {myTeams.length}
          </p>
          <p className="mt-2 text-xs text-[#A0A0A0]">Active memberships</p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {completion.missing.length > 0 && (
            <section className="rounded-2xl border border-[#E51B2B]/35 bg-[#111111] p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Strengthen Your Match Profile
                </h2>
                <Link
                  href="/settings"
                  className="text-xs font-semibold text-[#E51B2B] hover:underline"
                >
                  Update in Settings
                </Link>
              </div>
              <ul className="mt-4 space-y-2">
                {completion.missing.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-[#A0A0A0]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#E51B2B]" />
                    <span>Add {item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-display text-lg font-bold text-white">
                Current Teams
              </h2>
              <Link
                href="/teams/new"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E51B2B] hover:underline"
              >
                <span>New Team</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {myTeams.length === 0 ? (
              <div className="mt-5 rounded-xl border border-white/10 bg-[#171717] p-5 text-xs text-[#A0A0A0]">
                You haven&apos;t joined or created a team yet. Discover
                compatible builders or start a squad for an upcoming hackathon.
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {myTeams.map((team) => (
                  <li key={team.id}>
                    <Link
                      href={`/teams/${team.id}`}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#E51B2B]/50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {team.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#A0A0A0]">
                          Role: {team.role} · {team.open_positions} open
                          positions
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#A0A0A0]" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Recent Activity
            </h2>
            {notifications.length === 0 ? (
              <p className="mt-4 text-xs text-[#A0A0A0]">
                No notifications yet. Activity from connection requests, team
                invitations, and messages will appear here.
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className="rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-xs"
                  >
                    <p className="font-semibold text-white">{n.title}</p>
                    {n.body && (
                      <p className="mt-0.5 text-[#A0A0A0]">{n.body}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Upcoming Hackathons */}
        <section className="rounded-2xl border border-white/10 bg-[#111111] p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#E51B2B]" />
              <h2 className="font-display text-lg font-bold text-white">
                Upcoming Hackathons
              </h2>
            </div>
            <Link
              href="/hackathons"
              className="text-xs font-semibold text-[#E51B2B] hover:underline"
            >
              View All
            </Link>
          </div>

          {hackathons.length === 0 ? (
            <p className="mt-5 text-xs text-[#A0A0A0]">
              No hackathons available yet. Run{" "}
              <code className="text-white">004_seed_catalog.sql</code> or create
              an event in Phase 6.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {hackathons.map((hack) => (
                <Link
                  key={hack.id}
                  href={`/hackathons/${hack.id}`}
                  className="block rounded-xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#E51B2B]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      {hack.title}
                    </span>
                    {hack.is_sample && (
                      <span className="rounded border border-[#E51B2B]/35 bg-[#E51B2B]/10 px-2 py-0.5 font-mono text-[10px] text-[#E51B2B]">
                        Sample
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#A0A0A0]">
                    {hack.start_date} · {hack.mode.replace("_", " ")} ·{" "}
                    {hack.location ?? "Remote"}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
