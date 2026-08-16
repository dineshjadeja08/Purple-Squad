"use client";

import Link from "next/link";
import { CalendarCheck, Headphones, Home, Search, UserRound } from "lucide-react";

const items = [
  { label: "Home", href: "/", icon: Home },
  { label: "Bookings", href: "/account/bookings", icon: CalendarCheck },
  { label: "Search", href: "/services/ac-services", icon: Search },
  { label: "Support", href: "/help", icon: Headphones },
  { label: "Account", href: "/account", icon: UserRound },
];

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white md:hidden" aria-label="Mobile navigation">
      <div className="grid grid-cols-5">
        {items.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-neutral-500 hover:text-violet-700">
            <Icon className="h-5 w-5" aria-hidden />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
