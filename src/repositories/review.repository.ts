import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";

export class ReviewRepository {
  constructor(private supabase: SupabaseClient) {}

  async listVerified() {
    return this.supabase.from("reviews").select("*").eq("is_verified", true).order("created_at", { ascending: false });
  }

  async create(input: Database["public"]["Tables"]["reviews"]["Insert"]) {
    return this.supabase.from("reviews").insert(input).select("*").single();
  }
}
