import { cn } from "@/lib/utils";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-md border border-violet-100 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-800", className)}>
      {children}
    </span>
  );
}
