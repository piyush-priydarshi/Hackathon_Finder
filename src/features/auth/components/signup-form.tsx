"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { signupAction, type AuthActionState } from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    signupAction,
    INITIAL_STATE
  );
  const [showPassword, setShowPassword] = useState(false);

  if (state.status === "success") {
    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-[#E51B2B]/40 bg-[#171717] p-5 text-sm leading-relaxed text-white">
          <div className="flex items-center gap-2.5 font-display text-base font-semibold text-white">
            <CheckCircle2 className="h-5 w-5 text-[#E51B2B]" />
            <span>Verify your email</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">
            {state.message}
          </p>
        </div>

        <Link
          href="/login"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#E51B2B]"
        >
          <span>Return to Login</span>
          <ArrowRight className="h-4 w-4" />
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
          htmlFor="signup-name"
          className="block text-xs font-medium text-white/85"
        >
          Full Name
        </label>
        <input
          id="signup-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          placeholder="Ada Lovelace"
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#E51B2B] focus:outline-none"
        />
        {state.fieldErrors?.fullName?.[0] && (
          <p className="mt-1.5 text-xs text-[#E51B2B]">
            {state.fieldErrors.fullName[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-email"
          className="block text-xs font-medium text-white/85"
        >
          Email Address
        </label>
        <input
          id="signup-email"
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

      <div>
        <label
          htmlFor="signup-password"
          className="block text-xs font-medium text-white/85"
        >
          Password
        </label>
        <div className="relative mt-1.5">
          <input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            placeholder="8+ chars, letters & numbers"
            className="w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 pr-10 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#E51B2B] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#A0A0A0] transition-colors hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        {state.fieldErrors?.password?.[0] && (
          <p className="mt-1.5 text-xs text-[#E51B2B]">
            {state.fieldErrors.password[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-confirm"
          className="block text-xs font-medium text-white/85"
        >
          Confirm Password
        </label>
        <input
          id="signup-confirm"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          required
          placeholder="Repeat your password"
          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#E51B2B] focus:outline-none"
        />
        {state.fieldErrors?.confirmPassword?.[0] && (
          <p className="mt-1.5 text-xs text-[#E51B2B]">
            {state.fieldErrors.confirmPassword[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.65)] transition-all hover:bg-[#cc1726] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <span>Create Builder Account</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-xs text-[#A0A0A0]">
        Already have an account?{" "}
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
