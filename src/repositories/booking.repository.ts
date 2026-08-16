import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/lib/supabase/database.types";

export class BookingRepository {
  constructor(private supabase: SupabaseClient) {}

  async listMine() {
    return this.supabase.from("bookings").select("*, booking_items(*), booking_status_history(*)").order("created_at", { ascending: false });
  }

  async getMine(idOrNumber: string) {
    return this.supabase
      .from("bookings")
      .select("*, booking_items(*), booking_status_history(*), booking_issues(*), booking_attachments(*)")
      .or(`id.eq.${idOrNumber},booking_number.eq.${idOrNumber}`)
      .maybeSingle();
  }

  async create(input: Database["public"]["Functions"]["create_booking_transaction"]["Args"]) {
    return this.supabase.rpc("create_booking_transaction", { ...input, p_items: input.p_items as Json });
  }

  async cancel(bookingId: string, reason: string) {
    return this.supabase.rpc("cancel_booking", { p_booking_id: bookingId, p_reason: reason });
  }

  async reschedule(bookingId: string, slotId: string) {
    return this.supabase.rpc("reschedule_booking", { p_booking_id: bookingId, p_slot_id: slotId });
  }
}
