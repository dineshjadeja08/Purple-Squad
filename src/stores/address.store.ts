"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoAddresses } from "@/data/addresses";
import type { Address } from "@/types";

type AddressState = {
  addresses: Address[];
  addAddress: (address: Omit<Address, "id">) => Address;
  updateAddress: (address: Address) => void;
  deleteAddress: (id: string) => void;
  setDefault: (id: string) => void;
};

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: demoAddresses,
      addAddress: (address) => {
        const next = { ...address, id: `addr-${Date.now()}` };
        set({ addresses: [...get().addresses, next] });
        return next;
      },
      updateAddress: (address) => set({ addresses: get().addresses.map((item) => item.id === address.id ? address : item) }),
      deleteAddress: (id) => set({ addresses: get().addresses.filter((item) => item.id !== id) }),
      setDefault: (id) => set({ addresses: get().addresses.map((item) => ({ ...item, isDefault: item.id === id })) }),
    }),
    { name: "purple-squad-addresses" },
  ),
);
