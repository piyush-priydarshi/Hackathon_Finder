import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAuthenticatedUser } from "@/lib/supabase/server";
import { AppShell } from "@/components/layout/app-shell";

async function AuthenticatedAppContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  if (!isSupabaseConfigured()) {
    redirect("/login?setup=required");
  }

  const { supabase, user } = await getAuthenticatedUser();
  if (!user) {
    redirect("/login?redirectTo=/dashboard");
  }

  const [{ data: profile }, { count: unreadCount }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false),
  ]);

  const userName =
    (profile?.full_name as string | undefined) ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email?.split("@")[0] ||
    "Builder";

  return (
    <AppShell
      userId={user.id}
      userName={userName}
      userEmail={user.email ?? ""}
      avatarUrl={(profile?.avatar_url as string | null) ?? null}
      unreadNotifications={unreadCount ?? 0}
    >
      {children}
    </AppShell>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#080808] text-sm text-[#A0A0A0]">
          Loading workspace...
        </div>
      }
    >
      <AuthenticatedAppContainer>{children}</AuthenticatedAppContainer>
    </Suspense>
  );
}
