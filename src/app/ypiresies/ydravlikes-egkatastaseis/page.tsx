import { Droplets, Waves, Wrench, RefreshCw } from "lucide-react";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("ydravlikes-egkatastaseis")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function PlumbingPage() {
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
        ctaHref="/epikoinonia?service=ydravlikes-egkatastaseis"
      />
      <FeatureIconRow
        items={[
          { title: "Ύδρευση", icon: Droplets },
          { title: "Αποχέτευση", icon: Waves },
          { title: "Παρεμβάσεις δικτύου", icon: Wrench },
          { title: "Σε πλαίσιο ανακαίνισης", icon: RefreshCw },
        ]}
      />
      <ServicePageContent service={service} />
    </>
  );
}
