import type { SupabaseClient } from "@supabase/supabase-js";

export class AvailabilityRepository {
  constructor(private supabase: SupabaseClient) {}

  async listSlots(serviceAreaId: string, date: string) {
    return this.supabase
      .from("service_slots")
      .select("*")
      .eq("service_area_id", serviceAreaId)
      .eq("date", date)
      .eq("is_active", true)
      .order("start_time");
  }
}
