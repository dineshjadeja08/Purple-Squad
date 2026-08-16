import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const groups = [
  { title: "Company", links: [["About", "/about"], ["Professionals", "/partner"], ["Careers", "/about"]] },
  { title: "Services", links: [["AC Services", "/services/ac-services"], ["Cleaning", "/services/cleaning"], ["Electrical", "/services/electrical"], ["Plumbing", "/services/plumbing"]] },
  { title: "Support", links: [["Help Center", "/help"], ["Contact", "/contact"], ["Track Booking", "/track-booking"], ["My Bookings", "/account/bookings"]] },
  { title: "Legal", links: [["Privacy Policy", "/privacy"], ["Terms", "/terms"], ["Cancellation Policy", "/cancellation-policy"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 pb-24 text-white md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_2fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-neutral-300">Premium home services with transparent packages, verified professionals and accountable operations.</p>
          <div className="mt-5 grid gap-2 text-sm text-neutral-300">
            <span>Support: support@purplesquad.local</span>
            <span>Available in Chennai, Tirupattur and nearby service areas.</span>
          </div>
          <div className="mt-5 flex gap-3 text-sm font-semibold text-neutral-300" aria-label="Social links">
            {["IG", "FB", "X", "IN"].map((item) => <span key={item} className="grid h-8 w-8 place-items-center rounded-md border border-white/15">{item}</span>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="text-sm text-neutral-300 hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-neutral-400">© 2026 Purple Squad. All rights reserved.</div>
    </footer>
  );
}
