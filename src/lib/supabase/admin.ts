import { createClient } from "@supabase/supabase-js";
import { getSupabaseBrowserEnv, getSupabaseServiceRoleKey } from "@/lib/supabase/env";

export function createSupabaseAdminClient() {
  const { url } = getSupabaseBrowserEnv();
  return createClient(url, getSupabaseServiceRoleKey(), {
    auth: { persistSession: false },
  });
}
