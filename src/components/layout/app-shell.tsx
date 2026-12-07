"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  Compass,
  LayoutDashboard,
  Loader2,
  LogOut,
  MailCheck,
  Menu,
  MessageSquare,
  Settings,
  User,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { HackForgeLogo } from "@/components/brand/hackforge-logo";
import { logoutAction } from "@/features/auth/actions";
import { cn } from "@/lib/utils/cn";

function SignOutSubmitButton({ className }: { className: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <LogOut className="h-3.5 w-3.5" />
      )}
      <span>{pending ? "Signing out..." : "Sign Out"}</span>
    </button>
  );
}

interface AppShellProps {
  userId: string;
  userName: string;
  userEmail: string;
  avatarUrl?: string | null;
  unreadNotifications?: number;
  children: React.ReactNode;
}

export function AppShell({
  userId,
  userName,
  userEmail,
  avatarUrl,
  unreadNotifications = 0,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "My Profile", href: `/profile/${userId}`, icon: User },
    { label: "Connections", href: "/connections", icon: UserPlus },
    { label: "Create Team", href: "/teams/new", icon: Users },
    { label: "Invitations", href: "/invitations", icon: MailCheck },
    { label: "Hackathons", href: "/hackathons", icon: CalendarDays },
    { label: "Messages", href: "/messages", icon: MessageSquare },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const mobileBottomItems = [
    { label: "Home", href: "/dashboard", icon: LayoutDashboard },
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Teams", href: "/teams/new", icon: Users },
    { label: "Events", href: "/hackathons", icon: CalendarDays },
    { label: "Chat", href: "/messages", icon: MessageSquare },
  ];

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  const initials = userName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex min-h-dvh bg-[#080808] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#0b0b0b] lg:flex">
        <div className="flex h-16 items-center border-b border-white/10 px-5">
          <HackForgeLogo href="/dashboard" size="sm" showTag />
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="App Sidebar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "border border-[#E51B2B]/40 bg-[#E51B2B]/15 text-white"
                    : "border border-transparent text-[#A0A0A0] hover:bg-[#141414] hover:text-white"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-[#E51B2B]" : "text-[#A0A0A0]"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom User Card */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#141414] p-3">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={userName}
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E51B2B]/40 bg-[#080808] font-display text-xs font-bold text-[#E51B2B]">
                {initials || "HF"}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                {userName}
              </p>
              <p className="truncate text-[11px] text-[#A0A0A0]">
                {userEmail}
              </p>
            </div>
          </div>

          <form action={logoutAction} className="mt-2.5">
            <SignOutSubmitButton className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111111] px-3 py-2 text-xs font-medium text-[#A0A0A0] transition-colors hover:border-[#E51B2B]/50 hover:text-white disabled:opacity-60" />
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#080808]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle sidebar menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#141414] p-2 text-white"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <HackForgeLogo href="/dashboard" size="sm" />
          </div>

          <div className="hidden lg:block">
            <p className="font-mono text-xs tracking-wider text-[#A0A0A0] uppercase">
              Open Hackathon Community
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/invitations"
              prefetch
              aria-label="Notifications"
              className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/10 bg-[#141414] p-2 text-[#A0A0A0] transition-colors hover:border-[#E51B2B]/50 hover:text-white lg:min-h-0 lg:min-w-0"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E51B2B] text-[10px] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </Link>
            <Link
              href={`/profile/${userId}`}
              prefetch
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/10 bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#E51B2B]/50 lg:min-h-0"
            >
              View Profile
            </Link>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {mobileOpen && (
          <div className="border-b border-white/10 bg-[#0c0c0c] p-4 lg:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium",
                      active
                        ? "border border-[#E51B2B]/40 bg-[#E51B2B]/15 text-white"
                        : "border border-white/10 bg-[#141414] text-[#A0A0A0]"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#E51B2B]" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <form action={logoutAction} className="mt-3">
              <SignOutSubmitButton className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#141414] py-2.5 text-xs font-medium text-white disabled:opacity-60" />
            </form>
          </div>
        )}

        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
          {children}
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Mobile Bottom Navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080808]/95 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-5 gap-1">
            {mobileBottomItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={cn(
                    "flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-medium transition-colors",
                    active ? "text-[#E51B2B]" : "text-[#A0A0A0] hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
