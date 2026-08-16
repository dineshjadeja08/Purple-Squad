import { ServiceListSkeleton } from "@/app/services/[category]/page";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-40 rounded-3xl border border-neutral-200 bg-white" />
      <div className="mt-8"><ServiceListSkeleton /></div>
    </main>
  );
}
