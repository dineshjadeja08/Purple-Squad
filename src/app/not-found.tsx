import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-4 py-16 text-center">
      <div>
        <p className="text-sm font-semibold text-violet-700">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-950">This page is not available</h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-500">The page may have moved, or the service may not be live in your area yet.</p>
        <Link href="/" className="mt-6 inline-flex h-11 items-center justify-center rounded-[10px] bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800">Go home</Link>
      </div>
    </main>
  );
}
