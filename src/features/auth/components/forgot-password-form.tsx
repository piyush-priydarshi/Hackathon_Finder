"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  forgotPasswordAction,
  type AuthActionState,
} from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    forgotPasswordAction,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-[#E51B2B]/40 bg-[#171717] p-5">
          <div className="flex items-center gap-2.5 font-display text-base font-semibold text-white">
            <CheckCircle2 className="h-5 w-5 text-[#E51B2B]" />
            <span>Recovery Link Sent</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
            {state.message}
          </p>
        </div>

        <Link
          href="/login"
          className="flex w-full items-center justify-center rounded-full border border-white/15 bg-[#171717] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#E51B2B]"
        >
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-xl border border-[#E51B2B]/45 bg-[#E51B2B]/10 px-4 py-3 text-xs font-medium text-white"
        >
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor="forgot-email"
          className="block text-xs font-medium text-white/85"
        >
          Account Email
        </label>
        <input
          id="forgot-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#E51B2B] focus:outline-none"
        />
        {state.fieldErrors?.email?.[0] && (
          <p className="mt-1.5 text-xs text-[#E51B2B]">
            {state.fieldErrors.email[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.65)] transition-all hover:bg-[#cc1726] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending recovery link...</span>
          </>
        ) : (
          <>
            <span>Send Recovery Link</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-xs text-[#A0A0A0]">
        Remembered your password?{" "}
        <Link
          href="/login"
          className="font-semibold text-white underline-offset-4 hover:text-[#E51B2B] hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
