import Link from "next/link";

export default function HackathonsRoutePage() {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#111111] p-8">
      <span className="rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#E51B2B]">
        Coming in Phase 6
      </span>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">
        Hackathon Discovery
      </h1>
      <p className="mt-2 text-sm text-[#A0A0A0]">
        Full hackathon browsing, team participation registration, and
        recruiting squads discovery arrive in Phase 6.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex rounded-full bg-[#E51B2B] px-5 py-2.5 text-xs font-semibold text-white"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
