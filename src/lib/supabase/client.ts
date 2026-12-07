import { createBrowserClient } from "@supabase/ssr";
import { assertSupabaseConfigured } from "@/lib/supabase/config";

export function createClient() {
  const { url, anonKey } = assertSupabaseConfigured();
  return createBrowserClient(url, anonKey);
}
