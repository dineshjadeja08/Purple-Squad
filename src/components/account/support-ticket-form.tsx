"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createSupportTicketAction } from "@/app/actions/support.actions";

const categories = ["Booking issue", "Technician issue", "Payment issue", "Refund issue", "Service quality", "Other"];

export function SupportTicketForm() {
  const [category, setCategory] = useState(categories[0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string>();

  async function submit() {
    const result = await createSupportTicketAction({ category, subject, message });
    setStatus(result.ok ? "Support ticket created." : result.error);
    if (result.ok) {
      setSubject("");
      setMessage("");
    }
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="font-semibold text-neutral-950">Raise a support request</h2>
      <div className="mt-4 grid gap-3">
        <label className="text-sm font-semibold text-neutral-700">Category<select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal">{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="text-sm font-semibold text-neutral-700">Subject<input value={subject} onChange={(event) => setSubject(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-neutral-200 px-3 font-normal" /></label>
        <label className="text-sm font-semibold text-neutral-700">Message<textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className="mt-2 w-full rounded-xl border border-neutral-200 p-3 font-normal" /></label>
        <Button onClick={submit} disabled={!subject || !message}>Create ticket</Button>
        {status ? <p className="text-sm text-neutral-600" aria-live="polite">{status}</p> : null}
      </div>
    </section>
  );
}
