"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowRight,
  Compass,
  GitMerge,
  Globe,
  Rocket,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: "01",
    keyword: "Find",
    subtitle: "Build your profile & filter by campus or globally.",
    description:
      "List your technical and non-technical skills, college or independent status, preferred role, and weekend availability.",
    icon: Compass,
  },
  {
    number: "02",
    keyword: "Match",
    subtitle: "Transparent rule-based compatibility scoring.",
    description:
      "See exactly why two builders pair well across complementary stack, shared hackathon domains, and schedule overlap.",
    icon: GitMerge,
  },
  {
    number: "03",
    keyword: "Deploy",
    subtitle: "Form cross-college squads & ship together.",
    description:
      "Send invites, approve join requests, register for upcoming hackathons, and coordinate inside persistent team chat.",
    icon: Rocket,
  },
];

const NODE_TEAMMATES = [
  {
    id: "ananya",
    name: "Ananya Rao",
    initials: "AR",
    role: "ML & Backend",
    college: "BITS Pilani",
    x: 20,
    y: 26,
    score: "94% Fit",
  },
  {
    id: "chloe",
    name: "Chloe Nguyen",
    initials: "CN",
    role: "Product Design",
    college: "UWaterloo",
    x: 80,
    y: 24,
    score: "91% Fit",
  },
  {
    id: "samir",
    name: "Samir Patel",
    initials: "SP",
    role: "Cloud & DevOps",
    college: "Independent",
    x: 22,
    y: 78,
    score: "89% Fit",
  },
  {
    id: "maya",
    name: "Maya Lin",
    initials: "ML",
    role: "Mobile & UI",
    college: "NUS",
    x: 78,
    y: 78,
    score: "92% Fit",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>("ananya");
  const activeTeammate =
    NODE_TEAMMATES.find((t) => t.id === activeNodeId) ?? NODE_TEAMMATES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Transform-only card subtle lift on scroll (never hides opacity)
      gsap.from(".how-glass-card", {
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".how-flow-grid",
          start: "top 86%",
          once: true,
        },
      });

      // Sequential pulse on directional arrow connectors
      gsap.to(".how-arrow-badge", {
        scale: 1.12,
        boxShadow: "0 0 28px rgba(229,27,43,0.75)",
        duration: 0.8,
        stagger: { each: 0.35, repeat: -1, yoyo: true },
        ease: "sine.inOut",
      });

      // Draw glowing beams in the node map
      gsap.from(".node-beam", {
        strokeDashoffset: 60,
        duration: 1.1,
        stagger: 0.12,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".how-node-stage",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative border-t border-white/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl">
            From solo builder to{" "}
            <span className="text-[#E51B2B]">ship-ready squad.</span>
          </h2>
          <p className="mt-4 text-base text-[#A0A0A0]">
            Built around how real hackathon teams form — complementary skills,
            clear availability, and zero gatekeeping.
          </p>
        </div>

        {/* 3-Column Horizontal Frosted-Glass Flow Connected by Glowing Arrows */}
        <div className="how-flow-grid mt-14 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-11 lg:gap-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="contents">
                <article className="how-glass-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E51B2B]/55 hover:shadow-[0_18px_50px_-15px_rgba(229,27,43,0.45)] lg:col-span-3">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl font-bold text-[#E51B2B]">
                        {step.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0c0c0c]/80 text-white/75 transition-colors group-hover:border-[#E51B2B]/50 group-hover:text-[#E51B2B]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      {step.keyword}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-white/80">
                      {step.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#A0A0A0]">
                      {step.description}
                    </p>
                  </div>
                </article>

                {index < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center lg:col-span-1 lg:flex"
                  >
                    <div className="how-arrow-badge flex h-10 w-10 items-center justify-center rounded-full border border-[#E51B2B]/45 bg-[#141414]/85 text-[#E51B2B] shadow-[0_0_20px_rgba(229,27,43,0.4)] backdrop-blur-md">
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Teammate Node Diagram + Flanking Telemetry & Mini World Map Widgets */}
        <div className="how-node-stage mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Widget: System Telemetry Gauge */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-5 backdrop-blur-md lg:col-span-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A0A0A0] uppercase">
                <Activity className="h-3.5 w-3.5 text-[#E51B2B]" />
                Match Telemetry
              </span>
              <span className="h-2 w-2 rounded-full bg-[#E51B2B] shadow-[0_0_8px_#E51B2B]" />
            </div>

            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="font-display text-3xl font-bold text-white">
                  94.2%
                </p>
                <p className="text-[11px] text-[#A0A0A0]">
                  Squad Synergy Index
                </p>
              </div>
              <div className="flex h-12 items-end gap-1.5">
                {[38, 62, 54, 82, 95, 76].map((h, idx) => (
                  <span
                    key={idx}
                    style={{ height: `${h}%` }}
                    className="w-2 rounded-t bg-gradient-to-t from-[#8F101A] to-[#E51B2B]"
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-white/80">
              ACTIVE LINK:{" "}
              <span className="text-[#E51B2B]">{activeTeammate.name}</span>
            </div>
          </div>

          {/* Center: Interactive Builder Node Graph */}
          <div className="relative h-[290px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121212]/60 backdrop-blur-md lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E51B2B]/20 blur-3xl"
            />

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {NODE_TEAMMATES.map((node) => {
                const isSelected = node.id === activeNodeId;
                return (
                  <line
                    key={node.id}
                    x1="50"
                    y1="50"
                    x2={node.x}
                    y2={node.y}
                    stroke={isSelected ? "#E51B2B" : "rgba(229,27,43,0.4)"}
                    strokeWidth={isSelected ? "0.75" : "0.45"}
                    strokeDasharray="60"
                    strokeDashoffset="0"
                    className="node-beam"
                  />
                );
              })}
            </svg>

            <div
              style={{ left: "50%", top: "50%" }}
              className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#E51B2B] bg-[#0c0c0c] text-white shadow-[0_0_28px_rgba(229,27,43,0.75)]">
                <UserCheck className="h-6 w-6 text-[#E51B2B]" />
              </div>
              <span className="mt-1.5 rounded-full border border-white/15 bg-[#080808]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                YOU · LEAD
              </span>
            </div>

            {NODE_TEAMMATES.map((node) => {
              const isSelected = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  onClick={() => setActiveNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center focus:outline-none"
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full border font-display text-xs font-bold transition-all duration-200",
                      isSelected
                        ? "scale-110 border-[#E51B2B] bg-[#E51B2B] text-white shadow-[0_0_24px_rgba(229,27,43,0.85)]"
                        : "border-white/25 bg-[#171717]/90 text-white hover:border-[#E51B2B]"
                    )}
                  >
                    {node.initials}
                  </span>
                  <span className="mt-1 whitespace-nowrap rounded-md border border-white/10 bg-[#080808]/90 px-2 py-0.5 text-[10px] font-medium text-white/90">
                    {node.name} ·{" "}
                    <span className="text-[#E51B2B]">{node.score}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Widget: Floating Mini World Map & Cross-College Mesh */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-5 backdrop-blur-md lg:col-span-3">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A0A0A0] uppercase">
                <Globe className="h-3.5 w-3.5 text-[#E51B2B]" />
                Global Mesh
              </span>
              <span className="font-mono text-[10px] text-white/50">
                + COORD
              </span>
            </div>

            <svg
              viewBox="0 0 220 90"
              className="mt-3 h-20 w-full"
              aria-hidden="true"
            >
              {[
                [34, 30], [42, 28], [48, 34], [38, 38], [55, 55], [60, 65],
                [102, 26], [110, 28], [116, 34], [108, 45], [114, 58],
                [146, 30], [156, 35], [164, 42], [174, 32], [182, 58],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="1.8"
                  fill="rgba(255,255,255,0.28)"
                />
              ))}
              <path
                d="M 42 28 Q 100 12, 156 35"
                fill="none"
                stroke="#E51B2B"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <circle cx="42" cy="28" r="3" fill="#E51B2B" />
              <circle cx="156" cy="35" r="3" fill="#FFFFFF" />
              <circle cx="110" cy="28" r="2.8" fill="#E51B2B" />
            </svg>

            <p className="mt-2 text-xs font-medium text-white">
              {activeTeammate.role}
            </p>
            <p className="text-[11px] text-[#A0A0A0]">
              {activeTeammate.college} · Cross-College Ready
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
