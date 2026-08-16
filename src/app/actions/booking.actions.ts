"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { mapDatabaseError } from "@/lib/server/app-error";
import { BookingRepository } from "@/repositories/booking.repository";
import { cancelBookingSchema, createBookingSchema, rescheduleBookingSchema } from "@/schemas/server.schema";

export async function createBookingAction(input: unknown) {
  const parsed = createBookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message ?? "Invalid booking details" } };
  const repository = new BookingRepository(await createSupabaseServerClient());
  const { data, error } = await repository.create({
    p_address_id: parsed.data.addressId,
    p_service_area_id: parsed.data.serviceAreaId,
    p_slot_id: parsed.data.slotId,
    p_items: parsed.data.items.map((item) => ({ package_id: item.packageId, quantity: item.quantity })),
    p_issue_types: parsed.data.issueTypes,
    p_customer_notes: parsed.data.customerNotes,
    p_coupon_code: parsed.data.couponCode,
    p_payment_method: parsed.data.paymentMethod,
  });
  if (error) {
    const appError = mapDatabaseError(error);
    return { ok: false, error: { code: appError.code, message: appError.message } };
  }
  revalidatePath("/account/bookings");
  return { ok: true, booking: data };
}

export async function cancelBookingAction(input: unknown) {
  const parsed = cancelBookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message ?? "Invalid cancellation details" } };
  const repository = new BookingRepository(await createSupabaseServerClient());
  const { data, error } = await repository.cancel(parsed.data.bookingId, parsed.data.reason);
  if (error) {
    const appError = mapDatabaseError(error);
    return { ok: false, error: { code: appError.code, message: appError.message } };
  }
  revalidatePath("/account/bookings");
  return { ok: true, booking: data };
}

export async function rescheduleBookingAction(input: unknown) {
  const parsed = rescheduleBookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message ?? "Invalid reschedule details" } };
  const repository = new BookingRepository(await createSupabaseServerClient());
  const { data, error } = await repository.reschedule(parsed.data.bookingId, parsed.data.slotId);
  if (error) {
    const appError = mapDatabaseError(error);
    return { ok: false, error: { code: appError.code, message: appError.message } };
  }
  revalidatePath("/account/bookings");
  return { ok: true, booking: data };
}
