"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { loginAction, type AuthActionState } from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

interface LoginFormProps {
  redirectTo?: string;
  initialError?: string;
  setupRequired?: boolean;
}

export function LoginForm({
  redirectTo,
  initialError,
  setupRequired,
}: LoginFormProps) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    INITIAL_STATE
  );
  const [showPassword, setShowPassword] = useState(false);

  const bannerError =
    state.status === "error" ? state.message : initialError ?? undefined;

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {redirectTo && (
        <input type="hidden" name="redirectTo" value={redirectTo} />
      )}

      {setupRequired && !bannerError && (
        <div
          role="status"
          className="rounded-xl border border-white/15 bg-[#171717] px-4 py-3 text-xs text-[#A0A0A0]"
        >
          Authentication is required to access the dashboard. Configure
          Supabase credentials in <code className="text-white">.env.local</code>{" "}
          to sign in.
        </div>
      )}

      {bannerError && (
        <div
          role="alert"
          className="rounded-xl border border-[#E51B2B]/45 bg-[#E51B2B]/10 px-4 py-3 text-xs font-medium text-white"
        >
          {bannerError}
        </div>
      )}

      <div>
        <label
          htmlFor="login-email"
          className="block text-xs font-medium text-white/85"
        >
          Email Address
        </label>
        <input
          id="login-email"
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
        <div className="flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="block text-xs font-medium text-white/85"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[#A0A0A0] transition-colors hover:text-[#E51B2B]"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative mt-1.5">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            placeholder="••••••••"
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

      <button
        type="submit"
        disabled={isPending}
        className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.65)] transition-all hover:bg-[#cc1726] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <p className="pt-2 text-center text-xs text-[#A0A0A0]">
        New to HACKFORGE?{" "}
        <Link
          href="/signup"
          className="font-semibold text-white underline-offset-4 hover:text-[#E51B2B] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
