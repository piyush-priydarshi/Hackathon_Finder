"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const MATCH_SCENARIOS = [
  {
    id: "fs-ml",
    label: "Frontend + Backend/ML",
    pair: "React / Next.js Builder × PyTorch / FastAPI Engineer",
    overall: 94,
    breakdown: [
      { factor: "Complementary Technical Skills", weight: "35%", score: 96 },
      { factor: "Shared Hackathon Domains", weight: "25%", score: 92 },
      { factor: "Role Balance (UI + API)", weight: "20%", score: 98 },
      { factor: "Availability & Experience Fit", weight: "20%", score: 88 },
    ],
    explanation:
      "Both builders target Developer Tools hackathons, share weekend sprint availability, and cover opposite halves of a shipping stack with zero role overlap.",
  },
  {
    id: "sys-design",
    label: "Systems + Product Design",
    pair: "Rust / Cloud Architect × Figma & UX Lead",
    overall: 91,
    breakdown: [
      { factor: "Complementary Technical Skills", weight: "35%", score: 90 },
      { factor: "Shared Hackathon Domains", weight: "25%", score: 94 },
      { factor: "Role Balance (Infra + UX)", weight: "20%", score: 95 },
      { factor: "Availability & Experience Fit", weight: "20%", score: 84 },
    ],
    explanation:
      "Strong synergy between deep systems engineering and user-facing prototyping, increasing demo polish and judge presentation readiness.",
  },
  {
    id: "mobile-cloud",
    label: "Mobile + Full-Stack",
    pair: "Flutter / Swift Builder × Supabase / Web Engineer",
    overall: 88,
    breakdown: [
      { factor: "Complementary Technical Skills", weight: "35%", score: 86 },
      { factor: "Shared Hackathon Domains", weight: "25%", score: 90 },
      { factor: "Role Balance (Mobile + Web)", weight: "20%", score: 91 },
      { factor: "Availability & Experience Fit", weight: "20%", score: 85 },
    ],
    explanation:
      "Ideal for consumer or campus utility hackathons needing both a native mobile app and a live web admin dashboard.",
  },
];

export function CompatibilityShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(MATCH_SCENARIOS[0].id);
  const [displayScore, setDisplayScore] = useState(MATCH_SCENARIOS[0].overall);

  const scenario =
    MATCH_SCENARIOS.find((s) => s.id === selectedId) ?? MATCH_SCENARIOS[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      queueMicrotask(() => setDisplayScore(scenario.overall));
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { val: Math.max(50, scenario.overall - 24) };

      const animateMeters = () => {
        gsap.fromTo(
          ".score-bar-fill",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
          }
        );

        gsap.to(counter, {
          val: scenario.overall,
          duration: 0.65,
          ease: "power2.out",
          onUpdate: () => setDisplayScore(Math.round(counter.val)),
        });
      };

      ScrollTrigger.create({
        trigger: ".matching-panel",
        start: "top 85%",
        once: true,
        onEnter: animateMeters,
      });

      animateMeters();
    }, sectionRef);

    return () => ctx.revert();
  }, [scenario.overall, selectedId]);

  return (
    <section
      ref={sectionRef}
      id="matching"
      className="relative border-t border-white/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Transparent Matching Explanation */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
              Transparent Rule-Based Matching
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl">
              Know <span className="text-[#E51B2B]">why</span> a teammate fits
              before you invite.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
              Instead of opaque black-box scores, HACKFORGE evaluates
              complementary skills, preferred team roles, shared domains,
              experience level, and availability using clear weighted rules.
            </p>

            <div className="mt-7 space-y-2.5">
              {MATCH_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left backdrop-blur-md transition-all",
                    item.id === scenario.id
                      ? "border-[#E51B2B]/80 bg-[#171717]/85 text-white shadow-[0_10px_28px_-10px_rgba(229,27,43,0.4)]"
                      : "border-white/[0.08] bg-[#141414]/65 text-[#A0A0A0] hover:border-white/25 hover:text-white"
                  )}
                >
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className="font-mono text-xs font-semibold text-[#E51B2B]">
                    {item.overall}%
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Frosted Glass Breakdown Panel */}
          <div className="matching-panel lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-6 shadow-[0_24px_75px_-20px_rgba(229,27,43,0.22)] backdrop-blur-md sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A0A0A0]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#E51B2B]" />
                    <span>Rule-Based Compatibility Breakdown</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    {scenario.pair}
                  </h3>
                </div>
                <div className="rounded-xl border border-[#E51B2B]/40 bg-[#080808]/85 px-4 py-2 text-center">
                  <p className="font-display text-3xl font-bold text-[#E51B2B] tabular-nums">
                    {displayScore}%
                  </p>
                  <p className="text-[10px] tracking-wider text-[#A0A0A0] uppercase">
                    Match Score
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {scenario.breakdown.map((row) => (
                  <div key={row.factor}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-white">
                        {row.factor}
                      </span>
                      <span className="font-mono text-[#A0A0A0]">
                        Weight {row.weight} ·{" "}
                        <strong className="text-white">{row.score}%</strong>
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="score-bar-fill h-full origin-left rounded-full bg-gradient-to-r from-[#8F101A] to-[#E51B2B]"
                        style={{ width: `${row.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0b0b0b]/75 p-4 text-xs leading-relaxed text-[#A0A0A0]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E51B2B]" />
                <span>{scenario.explanation}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
