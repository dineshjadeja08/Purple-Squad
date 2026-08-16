import type { SupabaseClient } from "@supabase/supabase-js";

export class PaymentRepository {
  constructor(private supabase: SupabaseClient) {}

  async getPayableBooking(bookingId: string) {
    return this.supabase.from("bookings").select("*").eq("id", bookingId).single();
  }

  async findActiveAttempt(bookingId: string) {
    return this.supabase
      .from("payments")
      .select("*")
      .eq("booking_id", bookingId)
      .in("status", ["created", "pending", "processing"])
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
  }

  async createAttempt(input: {
    bookingId: string;
    customerId: string;
    providerOrderId: string;
    amountPaise: number;
    idempotencyKey: string;
  }) {
    return this.supabase.from("payments").insert({
      booking_id: input.bookingId,
      customer_id: input.customerId,
      provider: "razorpay",
      provider_order_id: input.providerOrderId,
      amount_paise: input.amountPaise,
      currency: "INR",
      status: "created",
      idempotency_key: input.idempotencyKey,
    }).select("*").single();
  }

  async recordCaptured(input: { orderId: string; paymentId: string; signature: string; method?: string | null }) {
    return this.supabase.rpc("record_payment_captured", {
      p_provider_order_id: input.orderId,
      p_provider_payment_id: input.paymentId,
      p_provider_signature: input.signature,
      p_method: input.method ?? null,
    });
  }

  async recordFailed(orderId: string, failureCode?: string, failureDescription?: string) {
    return this.supabase
      .from("payments")
      .update({ status: "failed", failure_code: failureCode, failure_description: failureDescription })
      .eq("provider_order_id", orderId)
      .select("*")
      .single();
  }

  async listAttempts(bookingId: string) {
    return this.supabase.from("payments").select("*").eq("booking_id", bookingId).order("created_at", { ascending: false });
  }

  async getAttempt(paymentId: string) {
    return this.supabase.from("payments").select("*").eq("id", paymentId).single();
  }
}
