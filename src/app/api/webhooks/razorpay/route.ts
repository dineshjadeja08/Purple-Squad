import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay/signature";
import { PaymentRepository } from "@/repositories/payment.repository";

export async function POST(request: Request) {
  const signature = request.headers.get("x-razorpay-signature");
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const rawBody = await request.text();
  if (!signature || !secret || !verifyRazorpayWebhookSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as {
    event: string;
    payload?: {
      payment?: { entity?: { id?: string; order_id?: string; method?: string; error_code?: string; error_description?: string } };
      order?: { entity?: { id?: string } };
    };
    created_at?: number;
    id?: string;
  };
  const eventId = payload.id ?? `${payload.event}:${payload.created_at ?? Date.now()}`;
  const supabase = createSupabaseAdminClient();
  const insert = await supabase.from("webhook_events").insert({
    provider: "razorpay",
    event_id: eventId,
    event_type: payload.event,
    payload,
  }).select("*").single();
  if (insert.error?.code === "23505") return NextResponse.json({ ok: true, duplicate: true });
  if (insert.error) return NextResponse.json({ error: "Could not record webhook" }, { status: 500 });

  const repository = new PaymentRepository(supabase);
  const payment = payload.payload?.payment?.entity;
  if (payload.event === "payment.captured" && payment?.order_id && payment.id) {
    await repository.recordCaptured({ orderId: payment.order_id, paymentId: payment.id, signature, method: payment.method });
  }
  if (payload.event === "payment.failed" && payment?.order_id) {
    await repository.recordFailed(payment.order_id, payment.error_code, payment.error_description);
  }

  await supabase.from("webhook_events").update({ processed_at: new Date().toISOString() }).eq("id", insert.data.id);
  return NextResponse.json({ ok: true });
}
