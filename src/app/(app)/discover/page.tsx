import Link from "next/link";

function PhaseShell({
  phase,
  title,
  description,
}: {
  phase: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#111111] p-8">
      <span className="rounded-full border border-[#E51B2B]/40 bg-[#E51B2B]/10 px-3 py-1 font-mono text-xs font-semibold text-[#E51B2B]">
        {phase}
      </span>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
        {description}
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex rounded-full bg-[#E51B2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#cc1726]"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default function DiscoverRoutePage() {
  return (
    <PhaseShell
      phase="Coming in Phase 4"
      title="Discover Teammates & Smart Matching"
      description="Multi-filter teammate search (My College vs Explore Everyone, college/location, skills, domains, experience, role, availability) and rule-based compatibility scoring are implemented in Phase 4."
    />
  );
}
