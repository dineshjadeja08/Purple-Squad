import { Suspense } from "react";
import { SuccessClient } from "@/components/checkout/success-client";

export const metadata = { title: "Booking Confirmed" };

export default function SuccessPage() {
  return <Suspense><SuccessClient /></Suspense>;
}
