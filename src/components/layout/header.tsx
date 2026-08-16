"use client";

import Link from "next/link";
import { BriefcaseBusiness, ChevronDown, Menu, Search, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LocationSelector } from "@/components/location/location-selector";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Services", href: "/services/ac-services" },
  { label: "Offers", href: "/offers" },
  { label: "Track Booking", href: "/track-booking" },
  { label: "Help", href: "/help" },
];

export function Header() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur transition-all", compact ? "py-2" : "py-3")}>
      <div className="hidden border-b border-neutral-100 pb-2 text-xs font-medium text-neutral-500 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
          <span>Verified home services in Chennai and Tirupattur</span>
          <div className="flex items-center gap-5">
            <Link href="/partner" className="inline-flex items-center gap-1 hover:text-violet-700"><BriefcaseBusiness className="h-3.5 w-3.5" /> Join as professional</Link>
            <Link href="/account/support" className="hover:text-violet-700">Support</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-5">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <LocationSelector />
          <Link href="/services/ac-services" className="flex h-10 items-center gap-2 rounded-lg border border-neutral-200 px-3 text-sm font-semibold text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50">
            <Search className="h-4 w-4" /> Search <ChevronDown className="h-3.5 w-3.5" />
          </Link>
          <Link href="/login" className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800"><UserRound className="h-4 w-4" /> Login</Link>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <LocationSelector />
          <Button variant="ghost" size="icon" aria-label="Open menu"><Menu className="h-5 w-5" /></Button>
        </div>
      </div>
    </header>
  );
}
