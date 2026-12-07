"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Building2,
  Clock,
  Globe,
  GraduationCap,
  MapPin,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

type DiscoveryMode = "my-college" | "explore-everyone";
type RoleFilter = "All" | "Frontend" | "Backend / AI" | "Design" | "Mobile";

const SAMPLE_PROFILES = [
  {
    id: "aarav",
    name: "Aarav Mehta",
    initials: "AM",
    mode: "my-college" as const,
    college: "NIT Trichy",
    location: "Tiruchirappalli, IN",
    roleCategory: "Frontend" as const,
    roleTitle: "Full-Stack Lead",
    availability: "Weekends · Available",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "chloe",
    name: "Chloe Nguyen",
    initials: "CN",
    mode: "explore-everyone" as const,
    college: "University of Waterloo",
    location: "Waterloo, CA",
    roleCategory: "Design" as const,
    roleTitle: "Product Designer",
    availability: "Evenings + Weekends",
    skills: ["Figma", "Design Systems", "Prototyping", "UX"],
  },
  {
    id: "samir",
    name: "Samir Patel",
    initials: "SP",
    mode: "explore-everyone" as const,
    college: "Independent",
    location: "London, UK",
    roleCategory: "Backend / AI" as const,
    roleTitle: "Cloud & DevOps",
    availability: "Full Weekend Sprints",
    skills: ["AWS", "Docker", "Terraform", "Go"],
  },
  {
    id: "rohan",
    name: "Rohan Verma",
    initials: "RV",
    mode: "explore-everyone" as const,
    college: "IIT Madras",
    location: "Chennai, IN",
    roleCategory: "Backend / AI" as const,
    roleTitle: "AI/ML Engineer",
    availability: "Weekends · Available",
    skills: ["PyTorch", "Python", "FastAPI", "LangGraph"],
  },
  {
    id: "ananya",
    name: "Ananya Rao",
    initials: "AR",
    mode: "my-college" as const,
    college: "BITS Pilani",
    location: "Pilani, IN",
    roleCategory: "Backend / AI" as const,
    roleTitle: "Backend & Systems",
    availability: "Weekends · Available",
    skills: ["Rust", "PostgreSQL", "Redis", "gRPC"],
  },
  {
    id: "maya",
    name: "Maya Lin",
    initials: "ML",
    mode: "explore-everyone" as const,
    college: "NUS",
    location: "Singapore, SG",
    roleCategory: "Mobile" as const,
    roleTitle: "Mobile & Frontend",
    availability: "Remote Global",
    skills: ["React Native", "TypeScript", "Tailwind", "Swift"],
  },
];

const ROLE_FILTERS: RoleFilter[] = [
  "All",
  "Frontend",
  "Backend / AI",
  "Design",
  "Mobile",
];

export function DiscoverShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<DiscoveryMode>("explore-everyone");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Transform-only subtle scale settle (never sets opacity: 0)
      gsap.from(".discover-card", {
        scale: 0.97,
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".discover-grid-wrap",
          start: "top 86%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1280px)", () => {
        gsap.to(".discover-float-up", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: ".discover-grid-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        gsap.to(".discover-float-down", {
          y: 22,
          ease: "none",
          scrollTrigger: {
            trigger: ".discover-grid-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const visibleProfiles = SAMPLE_PROFILES.filter((profile) => {
    const matchesMode =
      mode === "explore-everyone" ? true : profile.mode === "my-college";
    const matchesRole =
      roleFilter === "All" ? true : profile.roleCategory === roleFilter;
    return matchesMode && matchesRole;
  });

  return (
    <section
      ref={sectionRef}
      id="discover"
      className="relative border-t border-white/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
              Open Community Discovery
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl">
              Search your campus. Or{" "}
              <span className="text-[#E51B2B]">explore everyone.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0]">
            No email-domain lock-in. Switch between finding teammates at your
            college and discovering builders across universities, cities, and
            independent communities.
          </p>
        </div>

        {/* Mode & Filter Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:p-5">
          <div
            className="grid w-full grid-cols-2 rounded-xl border border-white/10 bg-[#080808]/80 p-1 sm:inline-flex sm:w-auto"
            role="tablist"
            aria-label="Discovery mode preview"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "my-college"}
              onClick={() => setMode("my-college")}
              className={cn(
                "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:min-h-0",
                mode === "my-college"
                  ? "bg-[#E51B2B] text-white shadow-[0_0_20px_rgba(229,27,43,0.45)]"
                  : "text-[#A0A0A0] hover:text-white"
              )}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>My College</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "explore-everyone"}
              onClick={() => setMode("explore-everyone")}
              className={cn(
                "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:min-h-0",
                mode === "explore-everyone"
                  ? "bg-[#E51B2B] text-white shadow-[0_0_20px_rgba(229,27,43,0.45)]"
                  : "text-[#A0A0A0] hover:text-white"
              )}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Explore Everyone</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs text-[#A0A0A0]">
              <Search className="h-3.5 w-3.5 text-[#E51B2B]" />
              Role:
            </span>
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={cn(
                  "min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:min-h-0 sm:px-3 sm:py-1",
                  roleFilter === role
                    ? "border-[#E51B2B] bg-[#E51B2B]/15 text-white"
                    : "border-white/10 bg-[#171717]/80 text-[#A0A0A0] hover:text-white"
                )}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* 3x2 Responsive Frosted-Glass Builder Cards Grid + Floating Corner Isometric Accents */}
        <div className="discover-grid-wrap relative mt-8">
          <div
            aria-hidden="true"
            className="discover-float-up pointer-events-none absolute -bottom-6 -left-6 z-20 hidden rounded-2xl border border-white/15 bg-[#141414]/85 p-3 shadow-[0_14px_35px_rgba(229,27,43,0.28)] backdrop-blur-xl will-change-transform xl:flex"
          >
            <Building2 className="h-6 w-6 text-[#E51B2B]" />
          </div>

          <div
            aria-hidden="true"
            className="discover-float-down pointer-events-none absolute -right-5 -top-5 z-20 hidden rounded-2xl border border-white/15 bg-[#141414]/85 p-3 shadow-[0_14px_35px_rgba(229,27,43,0.32)] backdrop-blur-xl will-change-transform xl:flex"
          >
            <MapPin className="h-6 w-6 text-[#E51B2B]" />
          </div>

          <div
            aria-hidden="true"
            className="discover-float-up pointer-events-none absolute -bottom-6 -right-5 z-20 hidden items-center gap-2 rounded-2xl border border-[#E51B2B]/35 bg-[#141414]/85 px-3.5 py-2.5 shadow-[0_14px_35px_rgba(229,27,43,0.3)] backdrop-blur-xl will-change-transform xl:flex"
          >
            <Globe className="h-5 w-5 text-[#E51B2B]" />
            <span className="font-mono text-[10px] tracking-wider text-white/85 uppercase">
              Global Campus Map
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProfiles.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-8 text-center backdrop-blur-md">
                <p className="text-sm font-medium text-white">
                  No sample builders in &ldquo;My College&rdquo; match that role
                  filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMode("explore-everyone");
                    setRoleFilter("All");
                  }}
                  className="mt-3 text-xs font-semibold text-[#E51B2B] hover:underline"
                >
                  Switch to Explore Everyone
                </button>
              </div>
            ) : (
              visibleProfiles.map((person) => (
                <article
                  key={person.id}
                  className="discover-card group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E51B2B]/55 hover:shadow-[0_22px_55px_-18px_rgba(229,27,43,0.45)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E51B2B]/45 bg-[#0a0a0a]/90 font-display text-sm font-bold text-[#E51B2B] shadow-[0_0_18px_rgba(229,27,43,0.2)]">
                          {person.initials}
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-white">
                            {person.name}
                          </h3>
                          <p className="text-xs font-medium text-[#ff6b78]">
                            {person.roleTitle}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full border border-white/10 bg-[#0c0c0c]/85 px-2.5 py-0.5 font-mono text-[10px] text-white/80">
                        {person.college}
                      </span>
                    </div>

                    <div className="mt-4 space-y-1.5 text-xs text-[#A0A0A0]">
                      <p className="flex items-center gap-2">
                        <GraduationCap className="h-3.5 w-3.5 text-white/55" />
                        <span>
                          {person.college} · {person.location}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-[#E51B2B]" />
                        <span>{person.availability}</span>
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {person.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-[#0b0b0b]/80 px-2.5 py-1 font-mono text-[11px] text-white/90"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Open to Squads
                    </span>
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-1 font-semibold text-white transition-colors hover:text-[#E51B2B]"
                    >
                      <span>Connect</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        {/* Centered Join Now CTA Underneath Grid */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <Link
            href="/signup"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#ff707b]/55 bg-gradient-to-b from-[#ff3143] via-[#E51B2B] to-[#9b101b] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-6px_rgba(229,27,43,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03]"
          >
            <span>Join Now</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="font-mono text-[11px] text-[#A0A0A0]">
            Illustrative sample directory — real student &amp; developer profiles
            load from Supabase after sign in.
          </p>
        </div>
      </div>
    </section>
  );
}
