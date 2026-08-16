import type { Coupon } from "@/types";

export const coupons: Coupon[] = [
  { code: "WELCOME100", type: "flat", value: 100, minimumOrder: 499, expiry: "2027-01-01T00:00:00.000Z" },
  { code: "SUMMER10", type: "percent", value: 10, minimumOrder: 899, maximumDiscount: 150, expiry: "2027-01-01T00:00:00.000Z" },
  { code: "ACCARE", type: "flat", value: 75, minimumOrder: 699, expiry: "2027-01-01T00:00:00.000Z", eligibleServices: ["svc-ac-general", "svc-ac-foam", "svc-ac-checkup"] },
  { code: "OLDCARE", type: "flat", value: 100, minimumOrder: 499, expiry: "2025-01-01T00:00:00.000Z" },
];
