"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { authService } from "@/services/auth.service";
import { phoneSchema } from "@/schemas/customer.schema";
import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";

export function LoginClient() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useSearchParams();
  const setPendingPhone = useAuthStore((state) => state.setPendingPhone);

  async function submit() {
    const result = phoneSchema.safeParse(phone);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Enter a valid phone number");
      return;
    }
    setLoading(true);
    await authService.requestOTP(phone);
    setPendingPhone(phone);
    router.push(`/verify-otp?redirect=${encodeURIComponent(params.get("redirect") ?? "/account")}`);
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 place-items-center px-4 py-12 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_rgba(17,17,17,0.07)]">
        <p className="text-sm font-semibold text-violet-700">Purple Squad account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">Login to continue</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">We will send a one-time code to verify your mobile number.</p>
        <label className="mt-6 block text-sm font-semibold text-neutral-800" htmlFor="phone">Mobile number</label>
        <div className="mt-2 flex rounded-xl border border-neutral-200 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
          <span className="grid h-12 place-items-center border-r border-neutral-200 px-3 text-sm font-semibold text-neutral-600">+91</span>
          <input id="phone" value={phone} onChange={(event) => { setPhone(event.target.value.replace(/\D/g, "").slice(0, 10)); setError(""); }} className="h-12 min-w-0 flex-1 rounded-r-xl px-3 outline-none" inputMode="numeric" />
        </div>
        {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
        <Button className="mt-6 w-full" onClick={submit} disabled={loading}>{loading ? "Sending code..." : "Continue"}</Button>
        <p className="mt-4 text-xs leading-5 text-neutral-500">By continuing, you agree to Purple Squad terms and privacy policy.</p>
      </section>
    </main>
  );
}
