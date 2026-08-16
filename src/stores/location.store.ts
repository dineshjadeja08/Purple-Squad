"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type LocationState = {
  city: string;
  setCity: (city: string) => void;
};

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      city: "Tirupattur",
      setCity: (city) => set({ city }),
    }),
    { name: "purple-squad-location" },
  ),
);
