import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { servicesService } from "@/services/services.service";
import { ServiceListingClient } from "@/components/services/service-listing-client";
import { EmptyState } from "@/components/common/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

type CategoryParams = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: CategoryParams): Promise<Metadata> {
  const { category } = await params;
  const match = categories.find((item) => item.slug === category);
  return {
    title: match ? `${match.name} in Chennai and Tirupattur` : "Services",
    description: match?.description ?? "Explore Purple Squad home services.",
  };
}

export default async function CategoryPage({ params }: CategoryParams) {
  const { category } = await params;
  const match = categories.find((item) => item.slug === category);
  if (!match) notFound();
  const services = await servicesService.getServicesByCategory(category);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <nav className="text-sm text-neutral-500" aria-label="Breadcrumb">
        <ol className="flex gap-2">
          <li>Home</li>
          <li aria-hidden>/</li>
          <li className="text-neutral-900">{match.name}</li>
        </ol>
      </nav>
      <div className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 md:p-8">
        <p className="text-sm font-semibold text-violet-700">Purple Squad services</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950 md:text-5xl">{match.name}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">{match.status === "active" ? "Compare packages, review what is included, and add services to your cart without leaving the page." : "This category is prepared in the architecture and will open soon."}</p>
      </div>
      <div className="mt-8">
        {match.status !== "active" ? (
          <EmptyState title="Coming soon" description="This service category is ready in the frontend architecture and can be activated when packages and pricing are available." />
        ) : services.length ? (
          <ServiceListingClient services={services} />
        ) : (
          <EmptyState title="No services available" description="Try another category or change your location." />
        )}
      </div>
    </main>
  );
}

export function ServiceListSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[210px_1fr_320px]">
      <Skeleton className="hidden h-72 lg:block" />
      <div className="space-y-4">
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
      </div>
      <Skeleton className="hidden h-96 lg:block" />
    </div>
  );
}
