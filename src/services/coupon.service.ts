import { coupons } from "@/data/coupons";
import { calculateCartTotals } from "@/lib/pricing";
import { mockDelay } from "@/lib/utils";
import type { CartLine } from "@/types";

export const couponService = {
  async validateCoupon(code: string, items: CartLine[]) {
    await mockDelay(250);
    const coupon = coupons.find((item) => item.code === code.trim().toUpperCase());
    if (!coupon) return { ok: false, message: "This coupon code is not valid." };
    if (new Date(coupon.expiry) < new Date()) return { ok: false, message: "This coupon has expired." };
    const totals = calculateCartTotals(items);
    if (totals.itemTotal - totals.packageDiscount < coupon.minimumOrder) return { ok: false, message: `Add more services to use ${coupon.code}.` };
    return { ok: true, message: `${coupon.code} applied.`, coupon };
  },
};
