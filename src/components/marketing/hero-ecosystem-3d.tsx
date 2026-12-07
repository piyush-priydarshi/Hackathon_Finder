"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  Code2,
  FileCode2,
  Gamepad2,
  GraduationCap,
  MapPin,
  Trophy,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const SAMPLE_HERO_CANDIDATES = [
  {
    id: "ananya",
    name: "Ananya Rao",
    initials: "AR",
    institution: "IIT Madras · B.Tech CS (3rd Year)",
    location: "Chennai, India · Weekends & Evenings",
    role: "ML & Backend Engineer",
    status: "Looking for Team",
    score: 94,
    skills: ["Python", "FastAPI", "PyTorch", "PostgreSQL"],
    reasons: [
      "Complementary backend/ML stack to your Frontend & Systems role",
      "Shared interest in FinTech & Developer Tools",
      "Matching weekend availability for 48-hour sprints",
    ],
  },
  {
    id: "marcus",
    name: "Marcus Chen",
    initials: "MC",
    institution: "Independent Builder · UI Fellow",
    location: "Toronto, Canada · Full Weekend Sprints",
    role: "Product Designer & Frontend",
    status: "Recruiting Teammates",
    score: 89,
    skills: ["Figma", "Next.js", "TypeScript", "Motion"],
    reasons: [
      "Covers UI/UX prototyping & judge pitch polish",
      "Open to cross-college remote hackathon squads",
      "3 previous hackathon finals",
    ],
  },
];

export function HeroEcosystem3D() {
  const [activeCandidateId, setActiveCandidateId] = useState(
    SAMPLE_HERO_CANDIDATES[0].id
  );
  const [tilt, setTilt] = useState({ x: 4, y: -6 });
  const [simAngle, setSimAngle] = useState(42);
  const [isHovering, setIsHovering] = useState(false);

  const candidate =
    SAMPLE_HERO_CANDIDATES.find((c) => c.id === activeCandidateId) ??
    SAMPLE_HERO_CANDIDATES[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 14).toFixed(1)),
      y: Number((nx * 16).toFixed(1)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const sliderOffset = ((simAngle - 50) / 50) * 12;
    setTilt({ x: 4, y: Number(sliderOffset.toFixed(1)) });
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setSimAngle(val);
    const yaw = ((val - 50) / 50) * 14;
    setTilt({ x: 4, y: Number(yaw.toFixed(1)) });
  };

  const parallaxOffset = (depth: number) => ({
    transform: `translate3d(${tilt.y * depth * 0.9}px, ${-tilt.x * depth * 0.9}px, 0)`,
  });

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[600px] overflow-hidden py-4 sm:overflow-visible sm:py-8"
    >
      {/* Orbital Crimson Particle Halo Behind Ecosystem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E51B2B]/25 bg-[radial-gradient(circle,rgba(229,27,43,0.22)_0%,rgba(143,16,26,0.08)_48%,transparent_72%)] blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[470px] w-[470px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] border-dashed"
      />

      {/* Glowing Particle Pathways SVG */}
      <svg
        viewBox="0 0 560 440"
        className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pathRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E51B2B" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ff6b78" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8F101A" stopOpacity="0.15" />
          </linearGradient>
          <filter id="glowLine">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M 85 110 C 160 120, 190 175, 250 190"
          fill="none"
          stroke="url(#pathRed)"
          strokeWidth="1.5"
          filter="url(#glowLine)"
        />
        <path
          d="M 380 65 C 345 120, 320 155, 295 180"
          fill="none"
          stroke="url(#pathRed)"
          strokeWidth="1.5"
          filter="url(#glowLine)"
        />
        <path
          d="M 485 190 C 425 210, 385 220, 330 220"
          fill="none"
          stroke="url(#pathRed)"
          strokeWidth="1.5"
          filter="url(#glowLine)"
        />
        <path
          d="M 105 335 C 175 315, 200 280, 240 265"
          fill="none"
          stroke="url(#pathRed)"
          strokeWidth="1.4"
        />
        <path
          d="M 455 340 C 395 315, 365 280, 325 265"
          fill="none"
          stroke="url(#pathRed)"
          strokeWidth="1.4"
        />

        {/* Glowing Junction Dots */}
        <circle cx="85" cy="110" r="3.5" fill="#E51B2B" />
        <circle cx="380" cy="65" r="3.5" fill="#FFFFFF" />
        <circle cx="485" cy="190" r="3.5" fill="#E51B2B" />
        <circle cx="105" cy="335" r="3" fill="#E51B2B" />
        <circle cx="455" cy="340" r="3" fill="#FFFFFF" />
      </svg>

      {/* Floating 3D Assets (Desktop/Tablet Parallax Layer) */}
      {/* 1. Floating 3D Trophy */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(1.4)}
        className="pointer-events-none absolute -left-2 top-8 z-20 hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#2a1215]/90 to-[#111111]/90 p-3 shadow-[0_14px_35px_rgba(229,27,43,0.3)] backdrop-blur-xl sm:flex"
      >
        <Trophy className="h-6 w-6 text-[#ff5a67] drop-shadow-[0_0_10px_rgba(229,27,43,0.8)]" />
      </motion.div>

      {/* 2. Floating 3D VR Headset Prism */}
      <motion.div
        animate={{ y: [4, -6, 4] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(1.8)}
        className="pointer-events-none absolute left-1/3 -top-2 z-20 hidden items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#1f1f1f]/90 to-[#0d0d0d]/90 p-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:flex"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect
            x="4"
            y="9"
            width="24"
            height="14"
            rx="5"
            fill="#171717"
            stroke="#E51B2B"
            strokeWidth="1.6"
          />
          <path
            d="M11 20C12.5 18 14 17 16 17C18 17 19.5 18 21 20"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="10.5" cy="14.5" r="2" fill="#E51B2B" />
          <circle cx="21.5" cy="14.5" r="2" fill="#E51B2B" />
        </svg>
      </motion.div>

      {/* 3. Top-Right Profile Node + MATCH FOUND tag */}
      <motion.div
        animate={{ y: [-4, 6, -4] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(1.6)}
        className="pointer-events-none absolute right-2 top-2 z-20 hidden items-center gap-2.5 sm:flex"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#171717]/85 shadow-[0_0_24px_rgba(229,27,43,0.4)] backdrop-blur-xl">
          <User className="h-5 w-5 text-white" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0c1a12]/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.25)] backdrop-blur-md uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Match Found
        </span>
      </motion.div>

      {/* 4. Right Hexagon Code Node + COLLABORATING tag */}
      <motion.div
        animate={{ y: [5, -4, 5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(2.1)}
        className="pointer-events-none absolute -right-2 top-1/2 z-20 hidden flex-col items-end gap-2 sm:flex"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E51B2B]/50 bg-[#1c1012]/90 text-[#ff5967] shadow-[0_0_24px_rgba(229,27,43,0.35)] backdrop-blur-xl">
          <Code2 className="h-5 w-5" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E51B2B]/40 bg-[#190b0d]/90 px-3 py-1 text-[10px] font-semibold tracking-wider text-white shadow-[0_0_20px_rgba(229,27,43,0.3)] backdrop-blur-md uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E51B2B]" />
          Collaborating
        </span>
      </motion.div>

      {/* 5. Bottom-Left Code Hex & Mini Terminal */}
      <motion.div
        animate={{ y: [-4, 5, -4] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(1.3)}
        className="pointer-events-none absolute -left-3 bottom-24 z-20 hidden rounded-xl border border-white/15 bg-[#141414]/85 p-2.5 shadow-lg backdrop-blur-xl sm:flex"
      >
        <FileCode2 className="h-5 w-5 text-[#E51B2B]" />
      </motion.div>

      {/* 6. Bottom-Right Game Controller 3D Badge */}
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 4.9, repeat: Infinity, ease: "easeInOut" }}
        style={parallaxOffset(1.9)}
        className="pointer-events-none absolute bottom-12 right-6 z-20 hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#1f1f1f]/90 to-[#0e0e0e]/90 p-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:flex"
      >
        <Gamepad2 className="h-6 w-6 text-white/90" />
      </motion.div>

      {/* Floating Frosted Candidate Switcher Tabs Above Card */}
      <div className="relative z-20 mb-3 flex flex-col gap-2 px-1 sm:flex-row sm:gap-2.5 sm:px-6">
        {SAMPLE_HERO_CANDIDATES.map((item) => {
          const isActive = item.id === candidate.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveCandidateId(item.id)}
              className={cn(
                "min-h-[44px] flex-1 rounded-xl border px-3.5 py-2.5 text-left backdrop-blur-xl transition-all duration-200",
                isActive
                  ? "border-[#E51B2B]/80 bg-[#1c1113]/85 text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.55)]"
                  : "border-white/15 bg-[#121212]/70 text-[#A0A0A0] hover:border-white/30 hover:text-white"
              )}
            >
              <p className="text-xs font-semibold">{item.name}</p>
              <p className="truncate text-[11px] opacity-80">{item.role}</p>
            </button>
          );
        })}
      </div>

      {/* Central Frosted Glassmorphic 3D Tilting Match Card */}
      <div
        style={{
          perspective: "1200px",
        }}
        className="relative z-10 sm:px-5"
      >
        <div
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: isHovering
              ? "transform 120ms ease-out"
              : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
            transformStyle: "preserve-3d",
          }}
          className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/[0.09] via-[#151515]/80 to-[#0c0c0c]/90 p-4 shadow-[0_32px_90px_-15px_rgba(229,27,43,0.42)] backdrop-blur-2xl sm:p-6"
        >
          {/* Specular Top Glass Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E51B2B]/55 bg-[#080808]/90 font-display text-sm font-bold text-[#E51B2B] shadow-[0_0_20px_rgba(229,27,43,0.28)]">
                {candidate.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-white">
                    {candidate.name}
                  </h2>
                  <span className="rounded-full border border-[#E51B2B]/45 bg-[#E51B2B]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#ff6b78]">
                    {candidate.status}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                  <GraduationCap className="h-3.5 w-3.5 text-[#E51B2B]" />
                  <span>{candidate.institution}</span>
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#A0A0A0]">
                  <MapPin className="h-3.5 w-3.5 text-white/50" />
                  <span>{candidate.location}</span>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E51B2B]/50 bg-[#080808]/85 px-3.5 py-2 text-center shadow-[0_0_24px_rgba(229,27,43,0.25)]">
              <p className="font-display text-2xl font-bold text-[#E51B2B]">
                {candidate.score}%
              </p>
              <p className="text-[10px] tracking-wider text-[#A0A0A0] uppercase">
                Rule Match
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {candidate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/15 bg-[#080808]/75 px-2.5 py-1 font-mono text-[11px] text-white/90"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-4 border-t border-white/15 pt-4">
            <p className="text-[11px] font-semibold tracking-wider text-white/65 uppercase">
              Why you work well together
            </p>
            <ul className="mt-2 space-y-1.5">
              {candidate.reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2 text-xs text-white/80"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E51B2B]" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive 3D Simulator Slider Inside Bottom Glass Bar */}
          <div className="mt-5 border-t border-white/15 pt-3.5">
            <input
              type="range"
              min={0}
              max={100}
              value={simAngle}
              onChange={handleSliderChange}
              aria-label="Interactive 3D ecosystem tilt simulator"
              style={{
                background: `linear-gradient(to right, #E51B2B ${simAngle}%, rgba(255,255,255,0.2) ${simAngle}%)`,
              }}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-white"
            />
          </div>
        </div>
      </div>

      {/* Mini Coordinate Graphics & Simulator Tag Underneath */}
      <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-3 px-2 sm:px-6">
        <div className="flex items-center gap-3 font-mono text-[10px] text-[#A0A0A0]">
          <span>
            PITCH:{" "}
            <strong className="text-white">
              {tilt.x >= 0 ? `+${tilt.x}` : tilt.x}°
            </strong>
          </span>
          <span className="text-[#E51B2B]">/</span>
          <span>
            YAW:{" "}
            <strong className="text-white">
              {tilt.y >= 0 ? `+${tilt.y}` : tilt.y}°
            </strong>
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-[#111111]/85 px-3 py-1 font-mono text-[10px] tracking-wider text-white/85 uppercase backdrop-blur-md">
          3D Ecosystem Simulator · Sample Preview
        </span>
      </div>
    </div>
  );
}
