"use client";

import { useMemo, useState } from "react";
import { Check, LocateFixed, MapPin, Search, X } from "lucide-react";
import { cities, recentLocations } from "@/data/locations";
import { useLocationStore } from "@/stores/location.store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LocationSelector() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { city, setCity } = useLocationStore();
  const filtered = useMemo(
    () => cities.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.popularAreas.join(" ").toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  function choose(nextCity: string) {
    setCity(nextCity);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-w-0 items-center gap-2 rounded-[10px] border border-neutral-200 bg-white px-3 py-2 text-left text-sm text-neutral-700 transition hover:border-violet-200 hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        aria-label="Choose service location"
      >
        <MapPin className="h-4 w-4 shrink-0 text-violet-700" aria-hidden />
        <span className="truncate">{city}</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-black/35 p-0 sm:grid sm:place-items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="location-title">
          <div className="absolute inset-x-0 bottom-0 max-h-[86vh] overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:static sm:w-full sm:max-w-xl sm:rounded-3xl">
            <div className="flex items-center justify-between border-b border-neutral-100 p-5">
              <div>
                <h2 id="location-title" className="text-lg font-semibold text-neutral-950">Select location</h2>
                <p className="mt-1 text-sm text-neutral-500">Services and prices can vary by city.</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close location selector">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-5 overflow-y-auto p-5">
              <button className="flex w-full items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-4 text-left" type="button">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-violet-700"><LocateFixed className="h-5 w-5" /></span>
                <span><span className="block font-semibold text-neutral-950">Use current location</span><span className="text-sm text-neutral-500">Mocked for the frontend foundation</span></span>
              </button>
              <label className="relative block">
                <span className="sr-only">Search city, locality or pincode</span>
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search city, locality or pincode"
                  className="h-12 w-full rounded-xl border border-neutral-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                />
              </label>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Recent</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentLocations.map((item) => (
                    <button key={item} onClick={() => choose(item)} className="rounded-lg border border-neutral-200 px-3 py-2 text-sm hover:bg-neutral-50" type="button">{item}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Popular service areas</p>
                <div className="mt-3 divide-y divide-neutral-100 rounded-2xl border border-neutral-200">
                  {filtered.map((item) => (
                    <button key={item.id} onClick={() => choose(item.name)} className="flex w-full items-center justify-between p-4 text-left hover:bg-neutral-50" type="button">
                      <span>
                        <span className="block font-semibold text-neutral-950">{item.name}</span>
                        <span className="mt-1 block text-sm text-neutral-500">{item.popularAreas.join(", ")}</span>
                      </span>
                      <Check className={cn("h-5 w-5", city === item.name ? "text-violet-700" : "text-transparent")} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
