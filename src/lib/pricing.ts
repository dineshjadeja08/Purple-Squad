import type { CartLine, Coupon } from "@/types";

export function calculateCartTotals(items: CartLine[], coupon?: Coupon | null) {
  const itemTotal = items.reduce((sum, item) => sum + (item.unitPrice + item.discount) * item.quantity, 0);
  const packageDiscount = items.reduce((sum, item) => sum + item.discount * item.quantity, 0);
  const afterPackageDiscount = itemTotal - packageDiscount;
  const visitFee = items.length > 0 && afterPackageDiscount < 1000 ? 99 : 0;
  const couponDiscount = coupon ? calculateCouponDiscount(afterPackageDiscount, coupon, items) : 0;
  const taxable = Math.max(afterPackageDiscount - couponDiscount + visitFee, 0);
  const tax = Math.round(taxable * 0.05);
  const grandTotal = taxable + tax;
  return { itemTotal, packageDiscount, visitFee, couponDiscount, tax, grandTotal };
}

export function calculateCouponDiscount(amount: number, coupon: Coupon, items: CartLine[]) {
  if (amount < coupon.minimumOrder) return 0;
  if (coupon.eligibleServices?.length && !items.some((item) => coupon.eligibleServices?.includes(item.serviceId))) return 0;
  if (coupon.type === "flat") return Math.min(coupon.value, amount);
  const percentValue = Math.round((amount * coupon.value) / 100);
  return Math.min(percentValue, coupon.maximumDiscount ?? percentValue);
}
