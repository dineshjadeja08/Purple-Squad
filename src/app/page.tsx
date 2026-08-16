import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Headphones,
  MapPin,
  ShieldCheck,
  Star,
  Timer,
  WalletCards,
} from "lucide-react";
import { offers } from "@/data/offers";
import { reviews } from "@/data/reviews";
import { CategoryCard } from "@/components/services/category-card";
import { SearchBox } from "@/components/services/search-box";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { servicesService } from "@/services/services.service";

export const revalidate = 300;

const heroImage = "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1400&q=80";

const marketplaceStats = [
  ["4.8/5", "average service rating"],
  ["30k+", "homes served across launch markets"],
  ["60 min", "typical AC service slot"],
  ["7-30 days", "workmanship warranty"],
];

const safetyItems = [
  { icon: ShieldCheck, title: "Verified professionals", text: "Partner onboarding, role checks, service-area eligibility and technician assignment controls are built into the platform." },
  { icon: WalletCards, title: "Transparent pricing", text: "Packages use database-backed prices and keep discounts, taxes and invoices visible through the booking journey." },
  { icon: CalendarCheck, title: "Slot discipline", text: "Scheduling is designed around capacity checks and technician conflict protection before work is assigned." },
  { icon: Headphones, title: "Operational support", text: "Customers can raise support tickets, track notifications and request eligible refunds from their account." },
];

const steps = [
  ["01", "Search by need", "Find AC cleaning, repair, gas refill or installation from a focused service catalogue."],
  ["02", "Pick a package", "Compare duration, inclusions, exclusions, warranty and price before adding to cart."],
  ["03", "Choose a slot", "Select address, timing, service notes and photos so the technician arrives prepared."],
  ["04", "Track the job", "Follow booking status, technician assignment, payment, invoice and support in one account."],
];

const serviceAreas = ["Chennai", "Tirupattur", "Vellore", "Bengaluru", "Ambattur", "Adyar", "Anna Nagar", "Katpadi"];

export default async function Home() {
  const [categories, packages] = await Promise.all([
    servicesService.getCategories(),
    servicesService.getServicesByCategory("ac-services"),
  ]);
  const featured = packages.slice(0, 3);

  return (
    <main className="bg-[#f6f7f9]">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 md:py-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Verified home service network</Badge>
              <Badge className="border-sky-200 bg-sky-50 text-sky-800">Chennai and Tirupattur live</Badge>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-[64px] lg:leading-[1.03]">
              Hire trusted home-service professionals without the guesswork.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Purple Squad brings HomeTriangle-style service discovery into a sharper, premium booking experience: search fast, compare clear packages, choose a slot and track the job end to end.
            </p>
            <div className="mt-7 max-w-3xl">
              <SearchBox />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services/ac-services" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800">
                Book AC service <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/track-booking" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 text-sm font-semibold text-neutral-900 transition hover:border-neutral-400">
                Track booking
              </Link>
            </div>
          </div>

          <aside className="lg:pt-2" aria-label="Purple Squad service snapshot">
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.10)]">
              <div className="relative h-56">
                <Image
                  src={heroImage}
                  alt="Technician inspecting a home air conditioner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                  fetchPriority="high"
                />
                <div className="absolute left-4 top-4 rounded-md bg-white/95 px-3 py-2 text-xs font-semibold text-neutral-900 shadow-sm">Next available today</div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-violet-700">Featured package</p>
                    <h2 className="mt-1 text-xl font-bold text-neutral-950">AC Foam Jet Service</h2>
                    <p className="mt-1 text-sm text-neutral-500">Deep indoor cleaning with cooling verification.</p>
                  </div>
                  <p className="text-lg font-bold text-neutral-950">{formatCurrency(799)}</p>
                </div>
                <div className="mt-5 grid grid-cols-3 divide-x divide-neutral-200 rounded-lg border border-neutral-200">
                  <Metric icon={Timer} label="60 mins" text="duration" />
                  <Metric icon={BadgeCheck} label="4.9" text="rating" />
                  <Metric icon={ShieldCheck} label="10 days" text="warranty" />
                </div>
                <Link href="/services/ac-services?service=ac-foam-jet-service" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-800">
                  View package <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-neutral-200 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {marketplaceStats.map(([value, label]) => (
            <div key={label} className="bg-white py-5">
              <p className="text-2xl font-bold text-neutral-950">{value}</p>
              <p className="mt-1 text-sm text-neutral-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section eyebrow="Service discovery" title="Start with the service category you need" description="Clear categories, visible availability and simple routing help customers get to the right package quickly.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
        </div>
      </Section>

      <Section eyebrow="Popular now" title="High-intent AC services" description="Packages are presented for comparison, not as generic cards. Customers can see price, duration, warranty and rating before opening details.">
        <div className="grid gap-4 lg:grid-cols-3">
          {featured.map((service) => (
            <Link key={service.id} href={`/services/ac-services?service=${service.slug}`} className="group overflow-hidden rounded-lg border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
              <div className="relative h-40">
                <Image src={service.thumbnail} alt={service.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-300 group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-neutral-950">{service.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-500">{service.shortDescription}</p>
                  </div>
                  <p className="shrink-0 text-base font-bold text-neutral-950">{formatCurrency(service.discountedPrice ?? service.price)}</p>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-xs text-neutral-600">
                  <span className="rounded-md bg-neutral-100 px-2 py-2">{service.duration}</span>
                  <span className="rounded-md bg-neutral-100 px-2 py-2">{service.rating} rating</span>
                  <span className="rounded-md bg-neutral-100 px-2 py-2">Warranty</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <section className="border-y border-neutral-200 bg-neutral-950">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-white sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Booking safety guide</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Built around accountability, not just convenience.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-300">
              The enterprise feel comes from operational clarity: verified roles, real support paths, payment checks, invoices and service history that customers can trust.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {safetyItems.map((item) => <SafetyItem key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <Section eyebrow="Booking flow" title="A clean journey from search to service completion" description="The customer should always know what happens next, what it costs and where to get help.">
        <div className="grid gap-3 md:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <article key={title} className="rounded-lg border border-neutral-200 bg-white p-5">
              <p className="text-sm font-bold text-violet-700">{number}</p>
              <h3 className="mt-4 font-bold text-neutral-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Offers" title="Promotions with clear terms" description="Offers are shown in a controlled, operationally readable format rather than fake urgency banners.">
        <div className="grid gap-4 md:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.id} className="rounded-lg border border-neutral-200 bg-white p-5">
              <Badge className="border-amber-200 bg-amber-50 text-amber-800">{offer.label}</Badge>
              <h3 className="mt-4 text-lg font-bold text-neutral-950">{offer.title}</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-500">{offer.description}</p>
              <p className="mt-5 inline-flex rounded-md border border-dashed border-neutral-300 px-3 py-2 text-sm font-bold text-neutral-900">{offer.code}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Customer proof" title="Service feedback from real journeys" description="The review surface is restrained and useful: rating, service context and verification state.">
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.id} className="rounded-lg border border-neutral-200 bg-white p-5">
              <div className="flex items-center gap-1 text-amber-500">{Array.from({ length: review.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400" />)}</div>
              <p className="mt-4 text-sm leading-6 text-neutral-600">&ldquo;{review.review}&rdquo;</p>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                <div><p className="font-semibold text-neutral-950">{review.customer}</p><p className="text-xs text-neutral-500">{review.service}</p></div>
                {review.verified ? <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Verified</Badge> : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-700">Professional network</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">Are you a skilled service professional?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-600">
              Join a platform designed for verified jobs, structured schedules and accountable customer support.
            </p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-[#f6f7f9] p-5">
            <div className="grid gap-3">
              {["Verified job requests", "Technician dashboard", "Assignment and status controls"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold text-neutral-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {item}
                </div>
              ))}
            </div>
            <Link href="/partner" className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white hover:bg-neutral-800">Join pro network</Link>
          </div>
        </div>
      </section>

      <Section eyebrow="Coverage" title="Service areas" description="Locality-aware pricing and availability are prepared for staged expansion.">
        <div className="flex flex-wrap gap-2">
          {serviceAreas.map((city) => <span key={city} className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-semibold text-neutral-700"><MapPin className="h-4 w-4 text-violet-700" />{city}</span>)}
        </div>
      </Section>

      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-950">Need AC service today?</h2>
            <p className="mt-2 text-sm text-neutral-600">Compare packages, choose a slot and keep every update in your account.</p>
          </div>
          <Link href="/services/ac-services" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800">
            Open AC services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function Section({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-700">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">{title}</h2>
          <p className="mt-3 text-base leading-7 text-neutral-600">{description}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function Metric({ icon: Icon, label, text }: { icon: LucideIcon; label: string; text: string }) {
  return (
    <div className="p-3">
      <Icon className="h-4 w-4 text-violet-700" />
      <p className="mt-2 text-sm font-bold text-neutral-950">{label}</p>
      <p className="text-xs text-neutral-500">{text}</p>
    </div>
  );
}

function SafetyItem({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <Icon className="h-5 w-5 text-emerald-300" />
      <h3 className="mt-4 font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-neutral-300">{text}</p>
    </article>
  );
}
