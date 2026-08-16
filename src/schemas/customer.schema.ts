import { z } from "zod";

export const phoneSchema = z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");
export const otpSchema = z.string().regex(/^\d{6}$/, "Enter the 6-digit OTP");

export const addressSchema = z.object({
  type: z.enum(["Home", "Office", "Other"]),
  house: z.string().min(2, "Enter house or flat details"),
  street: z.string().min(3, "Enter street or area"),
  landmark: z.string().optional(),
  city: z.string().min(2, "Enter city"),
  state: z.string().min(2, "Enter state"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  contactName: z.string().min(2, "Enter contact name"),
  mobile: phoneSchema,
});

export const profileSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
});

export const trackingSchema = z.object({
  bookingNumber: z.string().min(6, "Enter booking ID"),
  mobile: phoneSchema,
});
