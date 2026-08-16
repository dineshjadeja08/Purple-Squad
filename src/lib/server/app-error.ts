export type AppErrorCode =
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "SERVICE_UNAVAILABLE"
  | "SLOT_UNAVAILABLE"
  | "INVALID_COUPON"
  | "BOOKING_NOT_CANCELLABLE"
  | "BOOKING_NOT_RESCHEDULABLE"
  | "VALIDATION_ERROR"
  | "UNKNOWN";
  // Phase 4 payment/operations codes are represented by AppErrorCodeExtension below

export type AppErrorCodeExtension =
  | "PAYMENT_ORDER_FAILED"
  | "PAYMENT_VERIFICATION_FAILED"
  | "PAYMENT_ALREADY_COMPLETED"
  | "INVALID_PAYMENT_SIGNATURE"
  | "TECHNICIAN_NOT_ELIGIBLE"
  | "INVALID_BOOKING_TRANSITION"
  | "ADMIN_REQUIRED"
  | "TECHNICIAN_REQUIRED"
  | "REFUND_REQUIRED";

export class AppError extends Error {
  constructor(
    public code: AppErrorCode,
    message: string,
  ) {
    super(message);
  }
}

export function mapDatabaseError(error: { message?: string; code?: string } | null): AppError {
  const message = error?.message ?? "Unknown backend error";
  if (message.includes("slot_capacity_exceeded")) return new AppError("SLOT_UNAVAILABLE", "That time slot was just booked. Please choose another time.");
  if (message.includes("invalid_coupon") || message.includes("coupon_minimum_not_met")) return new AppError("INVALID_COUPON", "This coupon cannot be applied to the booking.");
  if (message.includes("booking_not_cancellable")) return new AppError("BOOKING_NOT_CANCELLABLE", "This booking cannot be cancelled anymore.");
  if (message.includes("booking_not_reschedulable")) return new AppError("BOOKING_NOT_RESCHEDULABLE", "This booking cannot be rescheduled anymore.");
  if (message.includes("not_found")) return new AppError("NOT_FOUND", "We could not find that record.");
  if (message.includes("unauthenticated")) return new AppError("UNAUTHENTICATED", "Please login to continue.");
  return new AppError("UNKNOWN", "Something went wrong. Please try again.");
}
