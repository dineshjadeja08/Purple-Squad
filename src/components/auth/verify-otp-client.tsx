"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { OTPInput } from "@/components/auth/otp-input";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth.store";

export function VerifyOtpClient() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const pendingPhone = useAuthStore((state) => state.pendingPhone);
  const loginWithPhone = useAuthStore((state) => state.loginWithPhone);
  const router = useRouter();
  const params = useSearchParams();
  const masked = useMemo(() => pendingPhone ? `+91 ${pendingPhone.slice(0, 2)}XXXXXX${pendingPhone.slice(-2)}` : "+91", [pendingPhone]);

  async function verify() {
    if (!pendingPhone) {
      router.push("/login");
      return;
    }
    setLoading(true);
    const result = await authService.verifyOTP(pendingPhone, otp);
    setLoading(false);
    if (!result.ok) {
      setError(result.error ?? "Invalid OTP");
      return;
    }
    loginWithPhone(pendingPhone);
    router.push(params.get("redirect") ?? "/account");
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 place-items-center px-4 py-12 sm:px-6">
      <section className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_rgba(17,17,17,0.07)]">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-950">Verify your number</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">We have sent a 6-digit code to <span className="font-semibold text-neutral-800">{masked}</span>.</p>
        <div className="mt-6"><OTPInput value={otp} onChange={(value) => { setOtp(value); setError(""); }} /></div>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        <Button className="mt-6 w-full" onClick={verify} disabled={otp.length !== 6 || loading}>{loading ? "Verifying..." : "Verify"}</Button>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-neutral-500">Resend code in 00:28</span>
          <Link href="/login" className="font-semibold text-violet-700">Change number</Link>
        </div>
      </section>
    </main>
  );
}
