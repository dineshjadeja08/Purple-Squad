import { notFound, redirect } from "next/navigation";
import { servicesService } from "@/services/services.service";

type ServiceParams = { params: Promise<{ category: string; service: string }> };

export default async function ServicePage({ params }: ServiceParams) {
  const { category, service } = await params;
  const match = await servicesService.getServiceBySlug(service);
  if (!match || match.categorySlug !== category) notFound();
  redirect(`/services/${category}?service=${service}`);
}
