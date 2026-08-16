import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-violet-700 text-white shadow-[0_8px_20px_rgba(109,40,217,0.16)] hover:bg-violet-800",
        variant === "secondary" && "bg-neutral-950 text-white hover:bg-neutral-800",
        variant === "ghost" && "text-neutral-700 hover:bg-neutral-100",
        variant === "outline" && "border border-neutral-300 bg-white text-neutral-900 hover:border-violet-300 hover:bg-violet-50",
        size === "sm" && "h-9 px-3 text-sm",
        size === "md" && "h-11 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        size === "icon" && "h-10 w-10 p-0",
        className,
      )}
      {...props}
    />
  );
}
