import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ILLUSTRATIVE_STATS = [
  {
    value: "Open",
    label: "No .edu or campus lock-in",
  },
  {
    value: "2 Modes",
    label: "My College & Explore Everyone",
  },
  {
    value: "4-Factor",
    label: "Transparent rule-based matching",
  },
  {
    value: "Cross-College",
    label: "Form squads across any location",
  },
];

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-transparent py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Platform Design Highlights (No fabricated user counts) */}
        <div className="mb-16">
          <p className="text-center font-mono text-[11px] tracking-widest text-[#A0A0A0] uppercase">
            Illustrative Platform Architecture · Open Community Standards
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ILLUSTRATIVE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[#141414]/65 p-5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E51B2B]/50 hover:shadow-[0_14px_35px_-15px_rgba(229,27,43,0.4)]"
              >
                <p className="font-display text-2xl font-bold text-[#E51B2B] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs text-[#A0A0A0]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Call to Action */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#E51B2B] uppercase">
            HACKFORGE
          </p>

          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.03] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Stop searching solo.{" "}
            <span className="text-[#E51B2B]">Build your team.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
            Create your builder profile in minutes, discover compatible
            teammates from your college or globally, and ship your next winning
            project.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/signup"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#ff707b]/55 bg-gradient-to-b from-[#ff3143] via-[#E51B2B] to-[#9b101b] px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-8px_rgba(229,27,43,0.8),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.03]"
            >
              <span>Find Your Team</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center rounded-full border border-white/15 bg-[#141414]/75 px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#171717]"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
