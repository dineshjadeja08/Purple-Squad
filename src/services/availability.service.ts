import { mockDelay } from "@/lib/utils";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { hasSupabaseBrowserEnv, isPublicExternalEnvironment } from "@/lib/supabase/env";

const supportedPincodes = new Set(["635601", "600040", "600020"]);

export const availabilityService = {
  async checkPincode(pincode: string) {
    if (hasSupabaseBrowserEnv()) {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.from("service_areas").select("id").eq("pincode", pincode).eq("is_active", true).maybeSingle();
      return !error && Boolean(data);
    }
    if (isPublicExternalEnvironment()) return false;
    await mockDelay(250);
    return supportedPincodes.has(pincode);
  },
  async getSlots(serviceAreaId: string, date: string) {
    if (!hasSupabaseBrowserEnv()) {
      if (isPublicExternalEnvironment()) throw new Error("Supabase is required for slots in staging and production.");
      return null;
    }
    const supabase = createSupabaseBrowserClient();
    return supabase.from("service_slots").select("*").eq("service_area_id", serviceAreaId).eq("date", date).eq("is_active", true).order("start_time");
  },
};
