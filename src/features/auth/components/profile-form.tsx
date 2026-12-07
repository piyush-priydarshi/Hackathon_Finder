"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import {
  updateProfileAction,
  type AuthActionState,
} from "@/features/auth/actions";

const INITIAL_STATE: AuthActionState = { status: "idle" };

interface ProfileFormProps {
  initialFullName: string;
  email: string;
}

export function ProfileForm({ initialFullName, email }: ProfileFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    INITIAL_STATE
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.status === "error" && state.message && (
        <div className="rounded-xl border border-[#E51B2B]/45 bg-[#E51B2B]/10 px-4 py-2.5 text-xs text-white">
          {state.message}
        </div>
      )}

      {state.status === "success" && state.message && (
        <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#171717] px-4 py-2.5 text-xs text-white">
          <CheckCircle2 className="h-4 w-4 text-[#E51B2B]" />
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="profile-email"
            className="block text-xs font-medium text-[#A0A0A0]"
          >
            Authenticated Email
          </label>
          <input
            id="profile-email"
            type="email"
            value={email}
            disabled
            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 text-sm text-white/60"
          />
        </div>

        <div>
          <label
            htmlFor="profile-name"
            className="block text-xs font-medium text-white/85"
          >
            Display Name
          </label>
          <input
            id="profile-name"
            name="fullName"
            type="text"
            defaultValue={initialFullName}
            required
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#171717] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E51B2B] focus:outline-none"
          />
          {state.fieldErrors?.fullName?.[0] && (
            <p className="mt-1.5 text-xs text-[#E51B2B]">
              {state.fieldErrors.fullName[0]}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-full bg-[#E51B2B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#cc1726] disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>Saving...</span>
          </>
        ) : (
          <>
            <Save className="h-3.5 w-3.5" />
            <span>Save Profile</span>
          </>
        )}
      </button>
    </form>
  );
}
