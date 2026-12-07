import { Suspense } from "react";
import Link from "next/link";
import { VerifiedStatusCard } from "@/features/auth/components/verified-status-card";

interface VerifiedPageProps {
  searchParams: Promise<{ error?: string }>;
}

async function VerifiedContent({ searchParams }: VerifiedPageProps) {
  const params = await searchParams;
  return <VerifiedStatusCard initialError={params.error === "1"} />;
}

export default function VerifiedPage(props: VerifiedPageProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#080808] px-4 py-12 pb-[calc(3rem+env(safe-area-inset-bottom))] text-white">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111111] p-8 text-center">
            <h1 className="font-display text-2xl font-bold text-white">
              Email verified successfully
            </h1>
            <div className="mt-7">
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#E51B2B] px-6 py-3 text-sm font-semibold text-white"
              >
                Back to sign in
              </Link>
            </div>
          </div>
        }
      >
        <VerifiedContent searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
