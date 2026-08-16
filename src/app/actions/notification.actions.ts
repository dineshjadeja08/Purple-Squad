"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { NotificationRepository } from "@/repositories/notification.repository";

export async function markNotificationReadAction(id: string) {
  const repository = new NotificationRepository(await createSupabaseServerClient());
  const { data, error } = await repository.markRead(id);
  if (error) return { ok: false, error: "Could not update notification." };
  return { ok: true, notification: data };
}

export async function markAllNotificationsReadAction() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { ok: false, error: "Please login." };
  const repository = new NotificationRepository(supabase);
  const { error } = await repository.markAllRead(userData.user.id);
  if (error) return { ok: false, error: "Could not update notifications." };
  return { ok: true };
}
