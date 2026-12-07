import Link from "next/link";
import { HackForgeLogo } from "@/components/brand/hackforge-logo";

const PLATFORM_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Discover Teammates", href: "#discover" },
  { label: "Skill Compatibility", href: "#matching" },
  { label: "Cross-College Teams", href: "#teams" },
  { label: "Hackathons", href: "#hackathons" },
];

const ACCOUNT_LINKS = [
  { label: "Create Account", href: "/signup" },
  { label: "Sign In", href: "/login" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808]/65 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <HackForgeLogo size="md" showTag />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
              Find your people. Build your team. Win together. Open-community
              hackathon team discovery for college students, graduates, and
              independent developers.
            </p>
            <p className="mt-4 text-xs tracking-widest text-white/40 uppercase">
              My College · Explore Everyone · Cross-College Teams
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-[#A0A0A0] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Account & Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A0A0A0] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-widest text-white/60 uppercase">
              Community
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111111] px-3.5 py-2 text-sm text-white transition-colors hover:border-[#E51B2B]/60 hover:bg-[#171717]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-[#E51B2B]"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
              <p className="text-xs text-[#A0A0A0]">
                <a
                  href="mailto:hello@hackforge.dev"
                  className="transition-colors hover:text-white"
                >
                  hello@hackforge.dev
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A0A0A0]">
            © 2026 HACKFORGE. Open Hackathon Team Discovery Platform.
          </p>
          <div className="flex items-center gap-6 text-xs text-[#A0A0A0]">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <a
              href="mailto:hello@hackforge.dev"
              className="transition-colors hover:text-white"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
