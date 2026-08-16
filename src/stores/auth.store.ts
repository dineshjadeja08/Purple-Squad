"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { demoUser } from "@/data/users";
import type { User } from "@/types";

type AuthState = {
  user: User | null;
  pendingPhone?: string;
  setPendingPhone: (phone: string) => void;
  loginWithPhone: (phone: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setPendingPhone: (phone) => set({ pendingPhone: phone }),
      loginWithPhone: (phone) => set({ user: { ...demoUser, phone }, pendingPhone: undefined }),
      logout: () => set({ user: null, pendingPhone: undefined }),
    }),
    { name: "purple-squad-auth" },
  ),
);
