import type { LucideIcon } from "lucide-react";

export function TrustBadge({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span>
        <span className="block text-sm font-semibold text-neutral-950">{title}</span>
        <span className="mt-1 block text-sm leading-5 text-neutral-500">{text}</span>
      </span>
    </div>
  );
}
