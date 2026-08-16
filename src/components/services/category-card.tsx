import Link from "next/link";
import { Paintbrush, Plug, Sparkles, Wind, Wrench, Zap } from "lucide-react";
import type { Category } from "@/types";
import { Badge } from "@/components/ui/badge";

const icons = { Wind, Sparkles, Wrench, Zap, Plug, Paintbrush };

export function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.icon as keyof typeof icons] ?? Sparkles;
  const active = category.status === "active";
  const content = (
    <div className="group h-full rounded-lg border border-neutral-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
      <div className="flex h-24 items-center justify-center rounded-md bg-[#f6f7f9]">
        <div className="grid h-14 w-14 place-items-center rounded-lg bg-white text-violet-700 shadow-sm">
          <Icon className="h-7 w-7" aria-hidden />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-neutral-950">{category.name}</h3>
          <p className="mt-1 text-sm leading-6 text-neutral-500">{category.description}</p>
        </div>
        {!active ? <Badge className="shrink-0 border-neutral-200 bg-neutral-50 text-neutral-500">Soon</Badge> : null}
      </div>
    </div>
  );

  return active ? <Link href={`/services/${category.slug}`}>{content}</Link> : content;
}
