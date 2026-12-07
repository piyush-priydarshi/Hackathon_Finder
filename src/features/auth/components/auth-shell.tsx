import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { HackForgeLogo } from "@/components/brand/hackforge-logo";

interface AuthShellProps {
  title: string;
  subtitle: string;
  supabaseConfigured: boolean;
  children: React.ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  supabaseConfigured,
  children,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#080808] px-4 py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-white">
      {/* Subtle Crimson Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, #E51B2B 0%, #8F101A 48%, transparent 75%)",
          }}
        />
        <div className="bg-editorial-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#111111] p-6 shadow-[0_28px_90px_-15px_rgba(229,27,43,0.25)] sm:p-8">
        <div className="flex items-center justify-between">
          <HackForgeLogo size="md" showTag />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A0A0A0] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
        </div>

        <div className="mt-7">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
            {subtitle}
          </p>
        </div>

        {!supabaseConfigured && (
          <div className="mt-5 rounded-xl border border-[#E51B2B]/40 bg-[#E51B2B]/10 p-4 text-xs leading-relaxed text-white/90">
            <div className="flex items-center gap-2 font-semibold text-[#E51B2B]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Supabase Configuration Required</span>
            </div>
            <p className="mt-1.5 text-[#A0A0A0]">
              Set{" "}
              <code className="text-white">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code className="text-white">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
              in <code className="text-white">.env.local</code>, then run the
              SQL migrations in <code className="text-white">supabase/migrations/</code>.
            </p>
          </div>
        )}

        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
