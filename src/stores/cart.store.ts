"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { calculateCartTotals } from "@/lib/pricing";
import type { CartLine, ServicePackage } from "@/types";

type CartState = {
  items: CartLine[];
  addService: (service: ServicePackage) => void;
  removeService: (serviceId: string) => void;
  increase: (serviceId: string) => void;
  decrease: (serviceId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addService: (service) =>
        set((state) => {
          const existing = state.items.find((item) => item.serviceId === service.id);
          if (existing) {
            return { items: state.items.map((item) => item.serviceId === service.id ? { ...item, quantity: item.quantity + 1 } : item) };
          }
          const price = service.discountedPrice ?? service.price;
          return {
            items: [
              ...state.items,
              {
                serviceId: service.id,
                serviceName: service.name,
                quantity: 1,
                unitPrice: price,
                discount: service.price - price,
                thumbnail: service.thumbnail,
                duration: service.duration,
                warranty: service.warranty,
              },
            ],
          };
        }),
      removeService: (serviceId) => set((state) => ({ items: state.items.filter((item) => item.serviceId !== serviceId) })),
      increase: (serviceId) => set((state) => ({ items: state.items.map((item) => item.serviceId === serviceId ? { ...item, quantity: item.quantity + 1 } : item) })),
      decrease: (serviceId) =>
        set((state) => ({
          items: state.items
            .map((item) => item.serviceId === serviceId ? { ...item, quantity: item.quantity - 1 } : item)
            .filter((item) => item.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "purple-squad-cart" },
  ),
);

export function getCartTotals(items: CartLine[]) {
  const totals = calculateCartTotals(items);
  return {
    subtotal: totals.itemTotal,
    discount: totals.packageDiscount,
    visitFee: totals.visitFee,
    tax: totals.tax,
    total: totals.grandTotal,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}
