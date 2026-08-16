import { describe, expect, it } from "vitest";
import { coupons } from "@/data/coupons";
import { calculateCartTotals } from "@/lib/pricing";
import type { CartLine } from "@/types";

const items: CartLine[] = [
  { serviceId: "svc-ac-foam", serviceName: "AC Foam Jet Service", quantity: 1, unitPrice: 799, discount: 200, thumbnail: "" },
  { serviceId: "svc-ac-checkup", serviceName: "AC Check-up", quantity: 1, unitPrice: 399, discount: 0, thumbnail: "" },
];

describe("calculateCartTotals", () => {
  it("calculates item totals, discounts, tax and grand total", () => {
    const totals = calculateCartTotals(items);
    expect(totals.itemTotal).toBe(1398);
    expect(totals.packageDiscount).toBe(200);
    expect(totals.visitFee).toBe(0);
    expect(totals.tax).toBe(60);
    expect(totals.grandTotal).toBe(1258);
  });

  it("applies a valid flat coupon", () => {
    const totals = calculateCartTotals(items, coupons.find((coupon) => coupon.code === "WELCOME100"));
    expect(totals.couponDiscount).toBe(100);
  });
});
