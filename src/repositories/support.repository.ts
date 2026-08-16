import type { SupabaseClient } from "@supabase/supabase-js";

export class SupportRepository {
  constructor(private supabase: SupabaseClient) {}

  async listMine() {
    return this.supabase.from("support_tickets").select("*, support_messages(*)").order("created_at", { ascending: false });
  }

  async create(input: { bookingId?: string | null; category: string; subject: string; message: string }) {
    return this.supabase.rpc("create_support_ticket", {
      p_booking_id: input.bookingId ?? null,
      p_category: input.category,
      p_subject: input.subject,
      p_message: input.message,
    });
  }

  async addMessage(ticketId: string, senderId: string, senderRole: string, message: string) {
    return this.supabase.from("support_messages").insert({ ticket_id: ticketId, sender_id: senderId, sender_role: senderRole, message }).select("*").single();
  }
}
