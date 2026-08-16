import type { SupabaseClient } from "@supabase/supabase-js";

export class RefundRepository {
  constructor(private supabase: SupabaseClient) {}

  async request(input: { paymentId: string; amountPaise: number; reason: string }) {
    return this.supabase.rpc("request_refund", {
      p_payment_id: input.paymentId,
      p_amount_paise: input.amountPaise,
      p_reason: input.reason,
    });
  }
}
