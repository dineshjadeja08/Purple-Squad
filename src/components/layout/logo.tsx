import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Purple Squad home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-700 text-sm font-black text-white">PS</span>
      <span className="text-lg font-bold tracking-tight text-neutral-950">Purple Squad</span>
    </Link>
  );
}
