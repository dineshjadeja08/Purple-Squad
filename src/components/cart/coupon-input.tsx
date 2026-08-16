"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { couponService } from "@/services/coupon.service";
import { useCartStore } from "@/stores/cart.store";
import { useCheckoutStore } from "@/stores/checkout.store";

export function CouponInput() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string>();
  const [loading, setLoading] = useState(false);
  const items = useCartStore((state) => state.items);
  const applied = useCheckoutStore((state) => state.couponCode);
  const setCoupon = useCheckoutStore((state) => state.setCoupon);

  async function applyCoupon() {
    setLoading(true);
    const result = await couponService.validateCoupon(code, items);
    setLoading(false);
    setMessage(result.message);
    if (result.ok) setCoupon(result.coupon);
  }

  return (
    <div>
      <div className="flex gap-2">
        <label htmlFor="coupon" className="sr-only">Coupon code</label>
        <input id="coupon" value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} placeholder="WELCOME100" className="enterprise-input min-w-0 flex-1" />
        <Button type="button" variant="outline" onClick={applyCoupon} disabled={!code || loading}>{loading ? "Checking" : "Apply"}</Button>
      </div>
      {applied ? <p className="mt-2 text-sm font-medium text-green-700">{applied} is applied.</p> : null}
      {message ? <p className={`mt-2 text-sm ${message.includes("applied") ? "text-green-700" : "text-red-600"}`}>{message}</p> : null}
    </div>
  );
}
