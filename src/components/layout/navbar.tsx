"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { HackForgeLogo } from "@/components/brand/hackforge-logo";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Discover", href: "#discover" },
  { label: "Matching", href: "#matching" },
  { label: "Teams", href: "#teams" },
  { label: "Hackathons", href: "#hackathons" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      scrollTo(href);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding,background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#080808]/90 py-3 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent bg-transparent py-5"
      )}
    >
      {/* Top Crimson Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8F101A] via-[#E51B2B] to-[#ff6b78] shadow-[0_0_10px_rgba(229,27,43,0.8)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <HackForgeLogo size="md" />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-[#A0A0A0] hover:text-white"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[#E51B2B] transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="px-3 py-2 text-sm font-medium text-[#A0A0A0] transition-colors duration-200 hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#ff707b]/50 bg-gradient-to-b from-[#ff3143] via-[#E51B2B] to-[#9b101b] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(229,27,43,0.65),inset_0_1px_1px_rgba(255,255,255,0.4)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_12px_30px_-4px_rgba(229,27,43,0.85)]"
          >
            <span>Find Your Team</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#111111] p-2.5 text-white transition-colors hover:border-[#E51B2B]/50 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#080808]/95 px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={cn(
                  "flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#171717] hover:text-white",
                  activeHref === item.href
                    ? "bg-[#171717] text-white"
                    : "text-[#A0A0A0]"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-[#111111] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
            >
              Login
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c81624]"
            >
              <span>Find Your Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
