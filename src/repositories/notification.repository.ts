import type { SupabaseClient } from "@supabase/supabase-js";

export class NotificationRepository {
  constructor(private supabase: SupabaseClient) {}

  async listMine() {
    return this.supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(30);
  }

  async markRead(id: string) {
    return this.supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("id", id).select("*").single();
  }

  async markAllRead(userId: string) {
    return this.supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", userId).is("read_at", null);
  }
}
