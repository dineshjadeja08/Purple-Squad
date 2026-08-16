import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
      <AlertCircle className="h-6 w-6 text-red-600" aria-hidden />
      <h3 className="mt-3 text-base font-semibold text-neutral-950">{title}</h3>
      <p className="mt-1 text-sm text-neutral-600">{description}</p>
      <Button className="mt-4" variant="outline">Try again</Button>
    </div>
  );
}
