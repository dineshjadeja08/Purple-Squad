import type { SupabaseClient } from "@supabase/supabase-js";

export class ProfileRepository {
  constructor(private supabase: SupabaseClient) {}

  async getCurrentProfile() {
    const { data: userResult, error: userError } = await this.supabase.auth.getUser();
    if (userError || !userResult.user) throw userError ?? new Error("Unauthenticated");
    return this.supabase.from("profiles").select("*").eq("id", userResult.user.id).single();
  }

  async updateCurrentProfile(input: { full_name?: string; email?: string | null; avatar_url?: string | null }) {
    const { data: userResult, error: userError } = await this.supabase.auth.getUser();
    if (userError || !userResult.user) throw userError ?? new Error("Unauthenticated");
    return this.supabase.from("profiles").update(input).eq("id", userResult.user.id).select("*").single();
  }
}
