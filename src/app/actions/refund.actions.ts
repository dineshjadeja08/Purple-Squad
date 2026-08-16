"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { RefundRepository } from "@/repositories/refund.repository";
import { refundRequestSchema } from "@/schemas/server.schema";

export async function requestRefundAction(input: unknown) {
  const parsed = refundRequestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid refund request." };
  const repository = new RefundRepository(await createSupabaseServerClient());
  const { data, error } = await repository.request(parsed.data);
  if (error) return { ok: false, error: "Refund request could not be created." };
  return { ok: true, refund: data };
}
