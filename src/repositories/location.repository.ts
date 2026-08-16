import type { SupabaseClient } from "@supabase/supabase-js";

export class LocationRepository {
  constructor(private supabase: SupabaseClient) {}

  async listCities() {
    return this.supabase.from("cities").select("*").eq("is_active", true).order("name");
  }

  async getServiceAreaByPincode(pincode: string) {
    return this.supabase.from("service_areas").select("*, cities(*)").eq("pincode", pincode).eq("is_active", true).maybeSingle();
  }
}
