import { mockDelay } from "@/lib/utils";
import { allowDevMockPayment, isPublicExternalEnvironment } from "@/lib/supabase/env";
import type { PaymentMethod, PaymentStatus } from "@/types";

function assertDevMockPaymentAllowed() {
  if (!allowDevMockPayment()) {
    throw new Error(isPublicExternalEnvironment() ? "Mock payment is not available in this environment." : "Enable local mock payment or use Razorpay checkout.");
  }
}

export const paymentService = {
  async createPaymentIntent(amount: number, method: PaymentMethod) {
    assertDevMockPaymentAllowed();
    await mockDelay(250);
    return { id: `pi_${Date.now()}`, amount, method, status: "pending" as PaymentStatus };
  },
  async simulatePayment(shouldFail = false) {
    assertDevMockPaymentAllowed();
    await mockDelay(900);
    return { status: shouldFail ? "failed" as const : "success" as const };
  },
  async getPaymentStatus() {
    assertDevMockPaymentAllowed();
    await mockDelay(150);
    return { status: "success" as PaymentStatus };
  },
};
