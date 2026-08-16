import Razorpay from "razorpay";

export function getRazorpayEnv() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("Razorpay test credentials are not configured.");
  }
  return { keyId, keySecret };
}

export function createRazorpayClient() {
  const { keyId, keySecret } = getRazorpayEnv();
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}
