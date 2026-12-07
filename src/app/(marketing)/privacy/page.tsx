export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#E51B2B] uppercase">
        Legal
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-white">
        Privacy Policy
      </h1>
      <p className="mt-6 text-sm leading-relaxed text-[#A0A0A0]">
        HACKFORGE stores only the profile, skill, team, and messaging details
        you choose to share to discover hackathon teammates. Private account
        information, connection requests, team invitations, and messages are
        protected by PostgreSQL Row-Level Security (RLS) so only authorized
        participants can view or update them.
      </p>
    </section>
  );
}
