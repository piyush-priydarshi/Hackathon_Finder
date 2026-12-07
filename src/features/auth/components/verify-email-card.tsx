"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, MailCheck } from "lucide-react";
import {
  resendVerificationAction,
  type AuthActionState,
} from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

interface VerifyEmailCardProps {
  initialEmail?: string;
}

export function VerifyEmailCard({ initialEmail = "" }: VerifyEmailCardProps) {
  const [state, formAction, isPending] = useActionState(
    resendVerificationAction,
    INITIAL_STATE
  );

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
        <div className="flex items-center gap-2.5 font-display text-base font-semibold text-white">
          <MailCheck className="h-5 w-5 text-[#E51B2B]" />
          <span>Confirm your email address</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
          Click the verification link we sent to your inbox. Once confirmed,
          you&apos;ll be guided directly into builder onboarding to set up your
          college, skills, and availability.
        </p>
      </div>

      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-xl border border-[#E51B2B]/45 bg-[#E51B2B]/10 px-4 py-3 text-xs font-medium text-white"
        >
          {state.message}
        </div>
      )}

      {state.status === "success" && state.message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{state.message}</span>
        </div>
      )}

      <form action={formAction} className="space-y-3">
        <div>
          <label
            htmlFor="verify-email-input"
            className="block text-xs font-medium text-white/85"
          >
            Didn&apos;t receive it? Resend verification link
          </label>
          <input
            id="verify-email-input"
            name="email"
            type="email"
            required
            defaultValue={initialEmail}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E51B2B] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#E51B2B] hover:bg-[#E51B2B] disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Resending...</span>
            </>
          ) : (
            <span>Resend Verification Email</span>
          )}
        </button>
      </form>

      <Link
        href="/login"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#cc1726]"
      >
        <span>Continue to Login</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
