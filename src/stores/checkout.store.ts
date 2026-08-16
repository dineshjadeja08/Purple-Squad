"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Address, CheckoutState, Coupon, PaymentMethod, TimeSlot } from "@/types";

type CheckoutActions = {
  setAddress: (address: Address) => void;
  setSchedule: (date: string, slot: TimeSlot) => void;
  setIssues: (issues: string[]) => void;
  setNotes: (notes: string) => void;
  setAttachments: (attachments: CheckoutState["attachmentsMetadata"]) => void;
  setCoupon: (coupon?: Coupon) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  resetCheckout: () => void;
};

const initial: CheckoutState = {
  issueTypes: [],
  notes: "",
  attachmentsMetadata: [],
};

export const useCheckoutStore = create<CheckoutState & CheckoutActions>()(
  persist(
    (set) => ({
      ...initial,
      setAddress: (selectedAddress) => set({ selectedAddress }),
      setSchedule: (selectedDate, selectedSlot) => set({ selectedDate, selectedSlot }),
      setIssues: (issueTypes) => set({ issueTypes }),
      setNotes: (notes) => set({ notes }),
      setAttachments: (attachmentsMetadata) => set({ attachmentsMetadata }),
      setCoupon: (coupon) => set({ couponCode: coupon?.code }),
      setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
      resetCheckout: () => set(initial),
    }),
    {
      name: "purple-squad-checkout",
      partialize: (state) => ({
        selectedAddress: state.selectedAddress,
        selectedDate: state.selectedDate,
        selectedSlot: state.selectedSlot,
        issueTypes: state.issueTypes,
        notes: state.notes,
        couponCode: state.couponCode,
        paymentMethod: state.paymentMethod,
      }),
    },
  ),
);
