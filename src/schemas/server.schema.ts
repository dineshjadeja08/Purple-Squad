import { z } from "zod";
import { addressSchema, profileSchema, trackingSchema } from "@/schemas/customer.schema";

export const createAddressSchema = addressSchema;
export const updateAddressSchema = addressSchema.extend({ id: z.string().uuid() });
export const updateProfileSchema = profileSchema;

export const createBookingSchema = z.object({
  addressId: z.string().uuid(),
  serviceAreaId: z.string().uuid(),
  slotId: z.string().uuid(),
  items: z.array(z.object({
    packageId: z.string().uuid(),
    quantity: z.number().int().positive().max(10),
  })).min(1),
  issueTypes: z.array(z.string().min(1)).max(8).default([]),
  customerNotes: z.string().max(500).optional(),
  couponCode: z.string().max(40).optional(),
  paymentMethod: z.string().default("mock"),
});

export const cancelBookingSchema = z.object({
  bookingId: z.string().uuid(),
  reason: z.string().min(2).max(160),
});

export const rescheduleBookingSchema = z.object({
  bookingId: z.string().uuid(),
  slotId: z.string().uuid(),
});

export const reviewSchema = z.object({
  bookingId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
});

export const trackingLookupSchema = trackingSchema;

export const supportTicketSchema = z.object({
  bookingId: z.string().uuid().optional().nullable(),
  category: z.enum(["Booking issue", "Technician issue", "Payment issue", "Refund issue", "Service quality", "Other"]),
  subject: z.string().min(3).max(120),
  message: z.string().min(5).max(1000),
});

export const refundRequestSchema = z.object({
  paymentId: z.string().uuid(),
  amountPaise: z.number().int().positive(),
  reason: z.string().min(3).max(240),
});
