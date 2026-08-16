import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PaymentRepository } from "@/repositories/payment.repository";

export const paymentReconciliationService = {
  async getBookingPaymentState(bookingId: string) {
    const repository = new PaymentRepository(await createSupabaseServerClient());
    const { data, error } = await repository.listAttempts(bookingId);
    if (error || !data) return { status: "unknown" as const, attempts: [] };
    if (data.some((attempt) => attempt.status === "paid")) return { status: "paid" as const, attempts: data };
    if (data.some((attempt) => ["created", "pending", "processing"].includes(attempt.status))) return { status: "confirming" as const, attempts: data };
    if (data.some((attempt) => attempt.status === "failed")) return { status: "failed" as const, attempts: data };
    return { status: "unpaid" as const, attempts: data };
  },
  async reconcilePayment(paymentId: string) {
    const repository = new PaymentRepository(await createSupabaseServerClient());
    const { data, error } = await repository.getAttempt(paymentId);
    if (error || !data) return { ok: false, error: "Payment attempt not found." };
    if (data.status === "paid") return { ok: true, status: "paid" };
    return { ok: true, status: data.status, action: "provider_lookup_required" };
  },
};
