"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { servicePackages, searchTerms } from "@/data/services";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return servicePackages.filter((service) =>
      [service.name, service.shortDescription, ...service.keywords].join(" ").toLowerCase().includes(term),
    ).slice(0, 5);
  }, [query]);

  return (
    <div className="relative w-full rounded-lg border border-neutral-200 bg-white p-2 shadow-[0_20px_70px_rgba(15,23,42,0.10)]">
      <div className="grid gap-2 md:grid-cols-[180px_1fr]">
        <div className="flex h-12 items-center gap-2 rounded-md bg-neutral-100 px-3 text-sm font-semibold text-neutral-700">
          <MapPin className="h-4 w-4 text-violet-700" />
          Chennai
        </div>
        <label className="relative block">
        <span className="sr-only">Search services</span>
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" aria-hidden />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActiveIndex((value) => Math.min(value + 1, Math.max(results.length - 1, 0)));
            }
            if (event.key === "ArrowUp") {
              event.preventDefault();
              setActiveIndex((value) => Math.max(value - 1, 0));
            }
            if (event.key === "Enter" && results[activeIndex]) {
              router.push(`/services/ac-services?service=${results[activeIndex].slug}`);
            }
          }}
          placeholder="What service are you looking for?"
          className="h-12 w-full rounded-md border border-transparent bg-white pl-10 pr-4 text-base outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
        />
        </label>
      </div>
      <div className="mt-2 flex flex-wrap gap-2 px-1 pb-1">
        {searchTerms.map((term) => (
          <button key={term} type="button" onClick={() => { setQuery(term); inputRef.current?.focus(); }} className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-50">
            {term}
          </button>
        ))}
      </div>
      {query ? (
        <div className="absolute left-0 right-0 top-[70px] z-20 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-2xl md:top-[68px]">
          {results.length ? (
            <div className="p-2">
              <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">Recommended services</p>
              {results.map((service, index) => (
                <Link
                  key={service.id}
                  href={`/services/ac-services?service=${service.slug}`}
                  className={`flex items-center justify-between rounded-md p-3 ${activeIndex === index ? "bg-violet-50" : "hover:bg-neutral-50"}`}
                >
                  <span>
                    <span className="block font-semibold text-neutral-950">{service.name}</span>
                    <span className="mt-1 block text-sm text-neutral-500">{service.shortDescription}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-neutral-400" aria-hidden />
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-5 text-sm text-neutral-500">No service found. Try AC cleaning or AC not cooling.</div>
          )}
        </div>
      ) : null}
    </div>
  );
}
