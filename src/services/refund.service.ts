export const refundService = {
  getPolicy(status: string) {
    if (["confirmed", "technician_assigned"].includes(status)) return { eligible: true, reviewRequired: status === "technician_assigned" };
    if (["technician_on_the_way", "arrived"].includes(status)) return { eligible: true, reviewRequired: true };
    return { eligible: false, reviewRequired: true };
  },
  async createRefundRequest(input: { paymentId: string; bookingId: string; amountPaise: number; reason: string }) {
    return {
      ok: true,
      refund: {
        id: `refund_${Date.now()}`,
        status: "pending",
        ...input,
      },
    };
  },
  async getRefundStatus(refundId: string) {
    return { id: refundId, status: "pending" };
  },
};
