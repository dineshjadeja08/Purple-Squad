"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ServicePackage } from "@/types";
import { CartSummary, MobileCartBar } from "@/components/cart/cart-summary";
import { ServiceDetailsDrawer } from "@/components/services/service-details-drawer";
import { ServicePackageCard } from "@/components/services/service-package-card";

export function ServiceListingClient({ services }: { services: ServicePackage[] }) {
  const params = useSearchParams();
  const [selected, setSelected] = useState<ServicePackage | null>(() => {
    const slug = params.get("service");
    return slug ? services.find((service) => service.slug === slug) ?? null : null;
  });
  const filters = useMemo(() => ["All", "Cleaning", "Repair", "Gas refill", "Installation"], []);
  const [filter, setFilter] = useState("All");
  const visible = services.filter((service) => filter === "All" || service.name.toLowerCase().includes(filter.toLowerCase()) || service.keywords.join(" ").toLowerCase().includes(filter.toLowerCase()));

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)_340px]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 enterprise-panel p-3">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">Filter services</p>
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${filter === item ? "bg-violet-700 text-white" : "text-neutral-600 hover:bg-neutral-50"}`} type="button">
                {item}
              </button>
            ))}
          </div>
        </aside>
        <main>
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={`shrink-0 rounded-lg border px-3 py-2 text-sm font-semibold ${filter === item ? "border-violet-700 bg-violet-700 text-white" : "border-neutral-200 bg-white text-neutral-600"}`} type="button">{item}</button>
            ))}
          </div>
          <div className="space-y-4">
            {visible.map((service) => <ServicePackageCard key={service.id} service={service} onDetails={setSelected} />)}
          </div>
        </main>
        <div className="hidden lg:block">
          <div className="sticky top-24"><CartSummary /></div>
        </div>
      </div>
      <MobileCartBar />
      <ServiceDetailsDrawer service={selected} onClose={() => setSelected(null)} />
    </>
  );
}
