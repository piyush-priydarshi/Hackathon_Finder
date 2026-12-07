"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, UserPlus, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TEAM_ROSTER = [
  {
    name: "Aarav Mehta",
    college: "NIT Trichy",
    role: "Full-Stack Lead",
    filled: true,
  },
  {
    name: "Chloe Nguyen",
    college: "University of Waterloo",
    role: "Product Designer",
    filled: true,
  },
  {
    name: "Samir Patel",
    college: "Independent Developer",
    role: "Cloud & DevOps",
    filled: true,
  },
  {
    name: "Open Position",
    college: "Any College / Independent",
    role: "ML / Data Engineer Needed",
    filled: false,
  },
];

export function TeamFormationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".roster-slot", {
        x: -16,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".roster-list",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="teams"
      className="relative border-t border-white/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Frosted Glass Cross-College Team Card Preview */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-6 shadow-[0_24px_75px_-20px_rgba(229,27,43,0.24)] backdrop-blur-md transition-all duration-300 hover:border-[#E51B2B]/40 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E51B2B]/40 bg-[#E51B2B]/10 text-[#E51B2B]">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Squad: Atlas Protocol
                    </h3>
                    <p className="text-xs text-[#A0A0A0]">
                      Cross-College Team · 3 Institutions Represented
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#E51B2B]">
                  3 / 4 Filled
                </span>
              </div>

              <div className="roster-list mt-6 space-y-3">
                {TEAM_ROSTER.map((slot) => (
                  <div
                    key={slot.role}
                    className={
                      slot.filled
                        ? "roster-slot flex flex-col items-start justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0b0b0b]/75 px-4 py-3 transition-colors hover:border-white/20 sm:flex-row sm:items-center"
                        : "roster-slot flex flex-col items-start justify-between gap-2 rounded-xl border border-dashed border-[#E51B2B]/65 bg-[#E51B2B]/10 px-4 py-3 shadow-[0_0_24px_rgba(229,27,43,0.16)] sm:flex-row sm:items-center"
                    }
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {slot.name}
                      </p>
                      <p className="text-xs text-[#A0A0A0]">
                        {slot.role} · {slot.college}
                      </p>
                    </div>
                    {slot.filled ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#141414] px-2.5 py-1 text-[11px] text-white/80">
                        <Check className="h-3 w-3 text-[#E51B2B]" />
                        Confirmed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E51B2B] px-3 py-1 text-[11px] font-semibold text-white shadow-[0_0_16px_rgba(229,27,43,0.65)]">
                        <UserPlus className="h-3 w-3" />
                        Open Slot
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
              Cross-College Team Management
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl">
              Build teams across{" "}
              <span className="text-[#E51B2B]">any campus or city.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
              Define required skills, set open positions, invite matched
              builders directly, and review incoming join requests in one place.
              Teammates can join from the same college or across the world.
            </p>

            <div className="mt-8">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414]/80 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E51B2B] hover:bg-[#E51B2B]"
              >
                <span>Create or Join a Team</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
