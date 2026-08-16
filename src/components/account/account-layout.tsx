"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BadgeCheck, BookOpenCheck, Headphones, Home, LogOut, MapPin, UserRound } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";

const nav = [
  { label: "Overview", href: "/account", icon: Home },
  { label: "My Bookings", href: "/account/bookings", icon: BookOpenCheck },
  { label: "Saved Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Profile", href: "/account/profile", icon: UserRound },
  { label: "Support", href: "/account/support", icon: Headphones },
];

export function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  return (
    <main className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
      <aside className="enterprise-panel overflow-hidden p-0 lg:sticky lg:top-24 lg:self-start">
        <div className="border-b border-neutral-200 bg-neutral-950 p-4 text-white">
          <p className="text-sm font-bold">Customer account</p>
          <p className="mt-1 flex items-center gap-2 text-xs text-neutral-300"><BadgeCheck className="h-3.5 w-3.5 text-emerald-300" /> Verified service history</p>
        </div>
        <div className="p-3">
        <nav className="grid gap-1">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold ${pathname === href ? "bg-violet-50 text-violet-800" : "text-neutral-600 hover:bg-neutral-50"}`}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
          <button type="button" onClick={() => { logout(); router.push("/"); }} className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </nav>
        </div>
      </aside>
      <section className="min-w-0">{children}</section>
    </main>
  );
}
