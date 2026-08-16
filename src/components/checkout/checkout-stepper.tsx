"use client";

import { Check } from "lucide-react";

const steps = ["Address", "Schedule", "Details", "Review", "Payment"];

export function CheckoutStepper({ current }: { current: number }) {
  return (
    <div className="enterprise-card p-4">
      <div className="md:hidden">
        <p className="text-sm font-semibold text-violet-700">Step {current + 1} of {steps.length}</p>
        <p className="mt-1 text-lg font-bold text-neutral-950">{steps[current]}</p>
      </div>
      <ol className="hidden items-center justify-between gap-3 md:flex">
        {steps.map((step, index) => (
          <li key={step} className="flex flex-1 items-center gap-2">
            <span className={`grid h-8 w-8 place-items-center rounded-lg text-sm font-bold ${index < current ? "bg-emerald-600 text-white" : index === current ? "bg-violet-700 text-white" : "bg-neutral-100 text-neutral-400"}`}>
              {index < current ? <Check className="h-4 w-4" /> : index + 1}
            </span>
            <span className={index <= current ? "font-semibold text-neutral-950" : "text-neutral-400"}>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
