import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
      <SearchX className="mx-auto h-8 w-8 text-violet-700" aria-hidden />
      <h3 className="mt-4 text-lg font-semibold text-neutral-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-neutral-500">{description}</p>
      <Button className="mt-5" variant="outline">Browse services</Button>
    </div>
  );
}
