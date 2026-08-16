import { mockDelay } from "@/lib/utils";
import { demoUser } from "@/data/users";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { allowDevMockAuth, hasSupabaseBrowserEnv, isPublicExternalEnvironment } from "@/lib/supabase/env";

export const authService = {
  async requestOTP(phone: string) {
    if (hasSupabaseBrowserEnv()) {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithOtp({
        phone: `+91${phone}`,
        options: { shouldCreateUser: true },
      });
      if (error) return { phone, expiresIn: 30, error: error.message };
      return { phone, expiresIn: 30 };
    }
    if (!allowDevMockAuth()) {
      return { phone, expiresIn: 0, error: isPublicExternalEnvironment() ? "Phone authentication is not configured for this environment." : "Enable local mock auth or configure Supabase Auth." };
    }
    await mockDelay(350);
    return { phone, expiresIn: 30 };
  },
  async verifyOTP(phone: string, otp: string) {
    if (hasSupabaseBrowserEnv()) {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.verifyOtp({
        phone: `+91${phone}`,
        token: otp,
        type: "sms",
      });
      if (error || !data.user) return { ok: false, error: error?.message ?? "Invalid verification code" };
      return {
        ok: true,
        user: {
          ...demoUser,
          id: data.user.id,
          phone,
          email: data.user.email ?? undefined,
        },
      };
    }
    if (!allowDevMockAuth()) {
      return { ok: false, error: isPublicExternalEnvironment() ? "Phone authentication is not configured for this environment." : "Enable local mock auth or configure Supabase Auth." };
    }
    await mockDelay(350);
    if (otp !== "123456") return { ok: false, error: "Invalid verification code" };
    return { ok: true, user: { ...demoUser, phone } };
  },
  async getCurrentUser() {
    if (hasSupabaseBrowserEnv()) {
      const supabase = createSupabaseBrowserClient();
      const { data } = await supabase.auth.getUser();
      if (!data.user) return null;
      return { ...demoUser, id: data.user.id, phone: data.user.phone?.replace("+91", "") ?? demoUser.phone, email: data.user.email ?? undefined };
    }
    if (!allowDevMockAuth()) return null;
    await mockDelay(100);
    return null;
  },
  async logout() {
    if (hasSupabaseBrowserEnv()) {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      return;
    }
    if (!allowDevMockAuth()) return;
    await mockDelay(100);
  },
};
