"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";

interface VerifiedStatusCardProps {
  initialError: boolean;
}

export function VerifiedStatusCard({ initialError }: VerifiedStatusCardProps) {
  const [isError, setIsError] = useState(initialError);

  useEffect(() => {
    const rawHash = window.location.hash;
    if (!rawHash) return;

    const hashParams = new URLSearchParams(rawHash.replace(/^#/, ""));
    const hasHashError =
      hashParams.has("error") ||
      hashParams.has("error_code") ||
      rawHash.toLowerCase().includes("error=");

    if (hasHashError) {
      queueMicrotask(() => setIsError(true));
    }

    // Clear the hash fragment cleanly without adding history entries
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }, []);

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111111] p-8 text-center shadow-2xl">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#171717]">
        {isError ? (
          <XCircle className="h-6 w-6 text-[#E51B2B]" />
        ) : (
          <CheckCircle2 className="h-6 w-6 text-emerald-400" />
        )}
      </div>

      <h1 className="mt-5 font-display text-2xl font-bold text-white">
        {isError
          ? "Verification link is invalid or has expired."
          : "Email verified successfully"}
      </h1>

      <div className="mt-7">
        <Link
          href="/login"
          className="inline-flex w-full items-center justify-center rounded-full bg-[#E51B2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#cc1726]"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
