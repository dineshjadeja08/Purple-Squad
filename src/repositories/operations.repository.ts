import type { SupabaseClient } from "@supabase/supabase-js";

export class OperationsRepository {
  constructor(private supabase: SupabaseClient) {}

  async listTechnicians() {
    return this.supabase.from("technicians").select("*, technician_service_areas(*), technician_skills(*)").order("full_name");
  }

  async listBookings() {
    return this.supabase.from("bookings").select("*, booking_items(*), booking_assignments(*)").order("created_at", { ascending: false });
  }

  async assignTechnician(bookingId: string, technicianId: string) {
    return this.supabase.rpc("assign_technician", { p_booking_id: bookingId, p_technician_id: technicianId });
  }

  async transitionJob(bookingId: string, nextStatus: string) {
    return this.supabase.rpc("transition_technician_job", { p_booking_id: bookingId, p_next_status: nextStatus });
  }

  async listNotifications() {
    return this.supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(20);
  }
}
