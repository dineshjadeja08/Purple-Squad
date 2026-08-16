import type { LucideIcon } from "lucide-react";

export function SupportCard({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text: string; action: string }) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5">
      <Icon className="h-6 w-6 text-violet-700" />
      <h2 className="mt-4 font-semibold text-neutral-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-neutral-500">{text}</p>
      <button className="mt-4 text-sm font-semibold text-violet-700">{action}</button>
    </article>
  );
}
