import { LayoutGrid, Lightbulb, Volume2, Sparkles } from "lucide-react";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("gypsosanides")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function DrywallPage() {
  return (
    <>
      <SplitServiceHero
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Υπηρεσίες", href: "/ypiresies" },
          { label: service.shortTitle },
        ]}
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.imageAlt}
        ctaHref="/epikoinonia?service=gypsosanides"
      />
      <FeatureIconRow
        items={[
          { title: "Διαχωρισμός χώρων", icon: LayoutGrid },
          { title: "Ψευδοροφές", icon: Lightbulb },
          { title: "Ειδικές κατασκευές", icon: Volume2 },
          { title: "Αισθητική & λειτουργικότητα", icon: Sparkles },
        ]}
      />
      <ServicePageContent service={service} />
    </>
  );
}
