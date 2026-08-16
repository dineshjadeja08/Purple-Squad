import { demoTechnician } from "@/data/technicians";
import { calculateCartTotals } from "@/lib/pricing";
import { mockDelay } from "@/lib/utils";
import type { Address, Booking, CartLine, Coupon, PaymentMethod, TimeSlot } from "@/types";

export function createBookingNumber(date = new Date()) {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `PS-${yy}${mm}${dd}-${suffix}`;
}

export const bookingService = {
  async createDraftBooking() {
    await mockDelay(150);
    return { id: "mock-draft-booking", status: "draft" as const };
  },
  async createBooking(input: {
    customerId: string;
    items: CartLine[];
    address: Address;
    scheduledDate: string;
    scheduledSlot: TimeSlot;
    issueTypes: string[];
    customerNotes?: string;
    attachments: { name: string; type: string; size: number }[];
    coupon?: Coupon | null;
    paymentMethod: PaymentMethod;
  }): Promise<Booking> {
    await mockDelay(450);
    const totals = calculateCartTotals(input.items, input.coupon);
    const now = new Date().toISOString();
    return {
      id: `booking-${Date.now()}`,
      bookingNumber: createBookingNumber(),
      customerId: input.customerId,
      items: input.items.map((item) => ({ ...item, warranty: "Service warranty included" })),
      address: input.address,
      scheduledDate: input.scheduledDate,
      scheduledSlot: input.scheduledSlot,
      issueTypes: input.issueTypes,
      customerNotes: input.customerNotes,
      attachments: input.attachments,
      subtotal: totals.itemTotal,
      discount: totals.packageDiscount + totals.couponDiscount,
      visitFee: totals.visitFee,
      tax: totals.tax,
      total: totals.grandTotal,
      couponCode: input.coupon?.code,
      paymentMethod: input.paymentMethod,
      paymentStatus: input.paymentMethod === "pay_after_service" ? "pending" : "success",
      bookingStatus: "technician_assigned",
      technician: demoTechnician,
      createdAt: now,
      updatedAt: now,
    };
  },
};
