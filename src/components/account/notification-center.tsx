"use client";

import { useState, useTransition } from "react";
import { Bell } from "lucide-react";
import { markAllNotificationsReadAction, markNotificationReadAction } from "@/app/actions/notification.actions";

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  readAt?: string | null;
};

export function NotificationCenter({ notifications = [] }: { notifications?: NotificationItem[] }) {
  const [items, setItems] = useState(notifications);
  const [message, setMessage] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const unread = items.filter((item) => !item.readAt).length;

  function markOneRead(id: string) {
    startTransition(async () => {
      const result = await markNotificationReadAction(id);
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setItems((current) => current.map((item) => (item.id === id ? { ...item, readAt: new Date().toISOString() } : item)));
      setMessage("Notification marked as read.");
    });
  }

  function markAllRead() {
    startTransition(async () => {
      const result = await markAllNotificationsReadAction();
      if (!result.ok) {
        setMessage(result.error);
        return;
      }
      setItems((current) => current.map((item) => ({ ...item, readAt: item.readAt ?? new Date().toISOString() })));
      setMessage("Notifications marked as read.");
    });
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold text-neutral-950"><Bell className="h-5 w-5 text-violet-700" /> Notifications</h2>
        {unread ? <span className="rounded-lg bg-violet-50 px-2 py-1 text-xs font-semibold text-violet-700">{unread} unread</span> : null}
      </div>
      {items.length ? (
        <>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <article key={item.id} className="rounded-xl bg-neutral-50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-neutral-950">{item.title}</p>
                    <p className="mt-1 text-sm text-neutral-500">{item.message}</p>
                  </div>
                  {!item.readAt ? <button onClick={() => markOneRead(item.id)} disabled={isPending} className="shrink-0 text-xs font-semibold text-violet-700">Read</button> : null}
                </div>
              </article>
            ))}
          </div>
          {unread ? <button onClick={markAllRead} disabled={isPending} className="mt-4 text-sm font-semibold text-violet-700">Mark all as read</button> : null}
        </>
      ) : (
        <p className="mt-4 rounded-xl bg-neutral-50 p-3 text-sm text-neutral-500">No notifications yet.</p>
      )}
      {message ? <p className="mt-3 text-sm text-neutral-600" aria-live="polite">{message}</p> : null}
    </section>
  );
}
