export type NotificationChannel = "in_app" | "email" | "sms" | "whatsapp";

export const notificationService = {
  async send(input: { channel: NotificationChannel; to?: string; title: string; message: string }) {
    if (input.channel === "email") {
      console.info("[dev-email]", { to: input.to, title: input.title });
    }
    if (input.channel === "whatsapp") {
      console.info("[dev-whatsapp]", { to: input.to, title: input.title });
    }
    return { ok: true, delivered: input.channel === "in_app" };
  },
};
