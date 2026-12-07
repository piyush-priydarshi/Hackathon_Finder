"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SAMPLE_HACKATHONS = [
  {
    title: "ETHIndia",
    location: "Bengaluru / In-Person",
    date: "Dec 2026",
    rallying: "Rallying • 42 Teams",
    tracks: ["Web3", "ZK Proofs", "Infra"],
  },
  {
    title: "NASA Space Apps",
    location: "Global / Hybrid",
    date: "Oct 2026",
    rallying: "Rallying • 128 Teams",
    tracks: ["AI/ML", "Earth Data", "Systems"],
  },
  {
    title: "Buildathon",
    location: "Online",
    date: "Nov 2026",
    rallying: "Rallying • 64 Teams",
    tracks: ["AI/ML", "FinTech", "DevTools"],
  },
  {
    title: "HackMIT",
    location: "Cambridge / Hybrid",
    date: "Sep 2026",
    rallying: "Rallying • 85 Teams",
    tracks: ["AI/ML", "FinTech", "Web3"],
  },
];

export function HackathonShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".map-flight-arc", {
        strokeDashoffset: 240,
        duration: 1.3,
        stagger: 0.25,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".map-wireframe-box",
          start: "top 88%",
          once: true,
        },
      });

      gsap.to(".map-hub-pulse", {
        scale: 1.45,
        opacity: 0.4,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        transformOrigin: "center center",
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hackathons"
      className="relative border-t border-white/10 bg-transparent py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Row + Floating 3D Wireframe World Map Graphic */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
                Hackathon Discovery
              </p>
              <span className="rounded-full border border-white/10 bg-[#141414]/75 px-3 py-0.5 font-mono text-[10px] text-[#A0A0A0] backdrop-blur-md">
                Sample Event Directory
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] text-white sm:text-5xl">
              Find events. Rally a{" "}
              <span className="text-[#E51B2B]">participating team.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              Browse upcoming campus, national, and global hackathons, create a
              squad for a specific event, or join open teams recruiting right
              now.
            </p>
          </div>

          {/* Glowing Red-and-White 3D Wireframe World Map Graphic */}
          <div className="map-wireframe-box lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]/55 p-4 backdrop-blur-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#E51B2B]/25 blur-2xl"
              />
              <svg
                viewBox="0 0 380 140"
                className="h-32 w-full"
                aria-label="Global hackathon wireframe map"
              >
                {[25, 50, 75, 100, 125].map((y) => (
                  <line
                    key={y}
                    x1="10"
                    y1={y}
                    x2="370"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.8"
                  />
                ))}
                {[40, 100, 160, 220, 280, 340].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="10"
                    x2={x}
                    y2="130"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="0.8"
                  />
                ))}
                {[
                  [68, 42], [78, 38], [88, 46], [96, 52], [82, 58], [105, 86], [114, 98],
                  [175, 40], [186, 36], [198, 42], [188, 62], [196, 82], [204, 96],
                  [246, 48], [260, 56], [274, 50], [286, 44], [298, 62], [312, 92],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="2.2"
                    fill={idx % 3 === 0 ? "#E51B2B" : "rgba(255,255,255,0.55)"}
                  />
                ))}
                {/* Animated Flight-Path Arcs */}
                <path
                  d="M 96 52 Q 180 14, 260 56"
                  fill="none"
                  stroke="#E51B2B"
                  strokeWidth="1.6"
                  strokeDasharray="240"
                  strokeDashoffset="0"
                  className="map-flight-arc"
                />
                <path
                  d="M 186 36 Q 240 22, 298 62"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="1.2"
                  strokeDasharray="240"
                  strokeDashoffset="0"
                  className="map-flight-arc"
                />
                <circle cx="96" cy="52" r="7" fill="rgba(229,27,43,0.28)" className="map-hub-pulse" />
                <circle cx="96" cy="52" r="4" fill="#FFFFFF" stroke="#E51B2B" strokeWidth="1.5" />
                <circle cx="260" cy="56" r="7.5" fill="rgba(229,27,43,0.32)" className="map-hub-pulse" />
                <circle cx="260" cy="56" r="4.5" fill="#E51B2B" />
                <circle cx="186" cy="36" r="6" fill="rgba(229,27,43,0.25)" className="map-hub-pulse" />
                <circle cx="186" cy="36" r="3.5" fill="#E51B2B" />
              </svg>
            </div>
          </div>
        </div>

        {/* Horizontal Row of 4 Frosted-Glass Event Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLE_HACKATHONS.map((event) => (
            <article
              key={event.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E51B2B]/55 hover:shadow-[0_22px_55px_-18px_rgba(229,27,43,0.45)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />

              <div>
                <div className="flex items-start justify-between gap-2">
                  {/* 3D Calendar Badge with Subtle Hover Lift */}
                  <div className="flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-[#262626] to-[#111111] shadow-[0_8px_20px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                    <span className="h-1.5 w-full rounded-t-lg bg-[#E51B2B]" />
                    <Calendar className="my-auto h-4 w-4 text-white" />
                  </div>

                  {/* Live Rallying Status Pill */}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/15 px-2.5 py-1 text-[10px] font-semibold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E51B2B]" />
                    Rallying
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {event.title}
                </h3>

                <div className="mt-3 space-y-1.5 text-xs text-[#A0A0A0]">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#E51B2B]" />
                    <span>{event.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-white/60" />
                    <span>{event.date}</span>
                  </p>
                  <p className="flex items-center gap-2 font-medium text-white/85">
                    <Users className="h-3.5 w-3.5 text-[#E51B2B]" />
                    <span>{event.rallying}</span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {event.tracks.map((track) => (
                    <span
                      key={track}
                      className="rounded-md border border-white/10 bg-[#0b0b0b]/85 px-2 py-0.5 font-mono text-[10px] text-white/85"
                    >
                      {track}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/signup"
                className="mt-5 inline-flex items-center gap-1.5 border-t border-white/10 pt-3.5 text-xs font-semibold text-white transition-colors hover:text-[#E51B2B]"
              >
                <span>Create Team</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
