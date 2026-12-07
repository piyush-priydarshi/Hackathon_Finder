"use client";

import { useActionState, useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  resetPasswordAction,
  type AuthActionState,
} from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    resetPasswordAction,
    INITIAL_STATE
  );
  const [showPassword, setShowPassword] = useState(false);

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
          htmlFor="reset-password"
          className="block text-xs font-medium text-white/85"
        >
          New Password
        </label>
        <div className="relative mt-1.5">
          <input
            id="reset-password"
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
          htmlFor="reset-confirm"
          className="block text-xs font-medium text-white/85"
        >
          Confirm New Password
        </label>
        <input
          id="reset-confirm"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          required
          placeholder="Repeat your new password"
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
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#E51B2B] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(229,27,43,0.65)] transition-all hover:bg-[#cc1726] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Updating password...</span>
          </>
        ) : (
          <>
            <span>Save New Password</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
