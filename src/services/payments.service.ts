export const paymentsService = {
  async getPaymentOptions() {
    return ["Razorpay", "UPI", "Cards", "Net Banking", "Pay after service"];
  },
};
