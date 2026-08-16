import { Suspense } from "react";
import { VerifyOtpClient } from "@/components/auth/verify-otp-client";

export const metadata = { title: "Verify OTP" };

export default function VerifyOtpPage() {
  return <Suspense><VerifyOtpClient /></Suspense>;
}
