"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div>
        <p className="text-sm font-semibold text-red-600">Something went wrong</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-950">We could not load this page</h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-500">Please try again. If the issue continues, support can help with your booking.</p>
        <Button className="mt-6" onClick={reset}>Try again</Button>
      </div>
    </main>
  );
}
