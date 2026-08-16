import { createRazorpayClient, getRazorpayEnv } from "@/lib/razorpay/client";
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay/signature";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PaymentRepository } from "@/repositories/payment.repository";

export const paymentGatewayService = {
  async createOrder(bookingId: string) {
    const supabase = await createSupabaseServerClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) return { ok: false, error: "Please login to pay." };
    const repository = new PaymentRepository(supabase);
    const { data: booking, error } = await repository.getPayableBooking(bookingId);
    if (error || !booking || booking.customer_id !== userData.user.id) return { ok: false, error: "Booking is not payable." };
    if (booking.payment_status === "paid") return { ok: false, error: "This booking is already paid." };

    const existing = await repository.findActiveAttempt(bookingId);
    if (existing.data) {
      return {
        ok: true,
        order: {
          id: existing.data.provider_order_id,
          amount: existing.data.amount_paise,
          currency: existing.data.currency,
          keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        },
      };
    }

    const razorpay = createRazorpayClient();
    const order = await razorpay.orders.create({
      amount: booking.total_paise,
      currency: "INR",
      receipt: booking.booking_number,
      notes: { booking_id: booking.id, booking_number: booking.booking_number },
    });
    const attempt = await repository.createAttempt({
      bookingId,
      customerId: userData.user.id,
      providerOrderId: order.id,
      amountPaise: booking.total_paise,
      idempotencyKey: `${booking.id}:${order.id}`,
    });
    if (attempt.error) return { ok: false, error: "Could not persist payment attempt." };
    return { ok: true, order: { id: order.id, amount: order.amount, currency: order.currency, keyId: getRazorpayEnv().keyId } };
  },

  async verifyPayment(input: { orderId: string; paymentId: string; signature: string }) {
    const { keySecret } = getRazorpayEnv();
    const valid = verifyRazorpayPaymentSignature({ ...input, secret: keySecret });
    if (!valid) return { ok: false, error: "Payment verification failed." };
    const repository = new PaymentRepository(await createSupabaseServerClient());
    const { data, error } = await repository.recordCaptured(input);
    if (error) return { ok: false, error: "Could not update payment." };
    return { ok: true, payment: data };
  },

  async getPaymentAttempts(bookingId: string) {
    const repository = new PaymentRepository(await createSupabaseServerClient());
    return repository.listAttempts(bookingId);
  },
};
