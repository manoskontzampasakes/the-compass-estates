import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { getServiceBySlug, services } from "@/data/services";
import { createMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.href,
    image: service.image,
    absolute: true,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={graph(
          serviceSchema(service),
          faqSchema(service.faqs),
          breadcrumbSchema([
            { name: "Αρχική", path: "/" },
            { name: "Υπηρεσίες", path: "/ypiresies" },
            { name: service.title, path: service.href },
          ]),
        )}
      />
      <ServiceDetail service={service} others={others} />
    </>
  );
}
