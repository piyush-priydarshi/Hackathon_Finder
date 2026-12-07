"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Compass } from "lucide-react";
import { HeroEcosystem3D } from "@/components/marketing/hero-ecosystem-3d";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { cn } from "@/lib/utils/cn";

gsap.registerPlugin(ScrollTrigger);

const BUTTON_PARTICLES = [
  { x: -16, y: -14, delay: "0ms" },
  { x: 18, y: -16, delay: "60ms" },
  { x: -20, y: 12, delay: "120ms" },
  { x: 16, y: 14, delay: "180ms" },
  { x: 0, y: -18, delay: "90ms" },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ecoWrapRef = useRef<HTMLDivElement>(null);
  const [secondaryHovered, setSecondaryHovered] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
      })
        .from(
          ".hero-stagger",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          "-=0.4"
        )
        .from(
          ecoWrapRef.current,
          {
            y: 22,
            scale: 0.96,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.55"
        );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (ecoWrapRef.current) {
          gsap.to(ecoWrapRef.current, {
            y: -26,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent pt-28 pb-20 sm:pt-36 sm:pb-24 lg:flex lg:min-h-[94vh] lg:items-center"
    >

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Core Platform Message & Refractive Glass CTAs */}
          <div className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111111]/85 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E51B2B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E51B2B]" />
              </span>
              <span className="text-[11px] font-medium tracking-wider text-white/85 uppercase">
                Open Hackathon Community · All Builders Welcome
              </span>
            </div>

            {/* Interactive Color-Shift Headline */}
            <h1 className="group/headline mt-6 font-display text-[34px] font-bold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line inline-block bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent transition-all duration-500 group-hover/headline:from-white group-hover/headline:via-[#ffb5bc] group-hover/headline:to-white">
                  Find Your People.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line inline-block bg-gradient-to-r from-[#E51B2B] via-[#ff4a59] to-[#E51B2B] bg-clip-text text-transparent transition-all duration-500 group-hover/headline:from-[#ff5f6d] group-hover/headline:via-white group-hover/headline:to-[#E51B2B]">
                  Build Your Team.
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line inline-block text-white transition-colors duration-300 group-hover/headline:text-[#ffccd1]">
                  Win Together.
                </span>
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              Connect with college students, recent grads, and independent
              developers ready to ship. Filter by your college or explore
              globally, match by real skills and availability, and form balanced
              hackathon teams.
            </p>

            {/* Primary & Secondary Interactive CTAs */}
            <div className="hero-stagger mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {/* Chunky Refractive Glass Red Pill CTA */}
              <Link
                href="/signup"
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#ff707b]/55 bg-gradient-to-b from-[#ff3143] via-[#E51B2B] to-[#9b101b] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-6px_rgba(229,27,43,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_18px_46px_-4px_rgba(229,27,43,0.92),inset_0_1px_2px_rgba(255,255,255,0.65)] active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-1/2 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <span className="relative z-10">Find Your Team</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              {/* Translucent Pill with Physics-Inspired Glowing Hover Particles */}
              <a
                href="#how-it-works"
                onMouseEnter={() => setSecondaryHovered(true)}
                onMouseLeave={() => setSecondaryHovered(false)}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#how-it-works");
                }}
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-[#E51B2B]/65 hover:bg-white/[0.08] hover:shadow-[0_0_30px_rgba(229,27,43,0.28)]"
              >
                {/* Orbiting Hover Particles */}
                {BUTTON_PARTICLES.map((p, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    style={{
                      transitionDelay: p.delay,
                      transform: secondaryHovered
                        ? `translate(${p.x}px, ${p.y}px) scale(1)`
                        : "translate(0px, 0px) scale(0)",
                    }}
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#E51B2B] shadow-[0_0_8px_#E51B2B] transition-all duration-500",
                      secondaryHovered ? "opacity-90" : "opacity-0"
                    )}
                  />
                ))}
                <Compass className="relative z-10 h-4 w-4 text-[#E51B2B] transition-transform duration-300 group-hover:rotate-45" />
                <span className="relative z-10">Explore How It Works</span>
              </a>
            </div>

            {/* Open Community Scope */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium tracking-wider text-[#A0A0A0] uppercase">
              <span>College Students</span>
              <span className="text-[#E51B2B]">/</span>
              <span>Recent Grads</span>
              <span className="text-[#E51B2B]">/</span>
              <span>Independent Devs</span>
              <span className="text-[#E51B2B]">/</span>
              <span>Cross-College Squads</span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Digital Teammate Node Ecosystem */}
          <div className="lg:col-span-6">
            <div ref={ecoWrapRef} className="will-change-transform">
              <HeroEcosystem3D />
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-12 hidden items-center justify-center lg:flex">
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#how-it-works");
            }}
            className="group inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-widest text-[#A0A0A0] uppercase transition-colors hover:text-white"
          >
            <span>Explore How It Works</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#E51B2B] transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
