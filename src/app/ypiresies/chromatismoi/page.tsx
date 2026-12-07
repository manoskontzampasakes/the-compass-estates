import { PaintBucket, Home, Brush, FlaskConical } from "lucide-react";
import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { FeatureIconRow } from "@/components/sections/FeatureIconRow";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("chromatismoi")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function PaintingPage() {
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
        ctaHref="/epikoinonia?service=chromatismoi"
      />
      <FeatureIconRow
        items={[
          { title: "Εσωτερικοί χώροι", icon: PaintBucket },
          { title: "Εξωτερικές επιφάνειες", icon: Home },
          { title: "Προετοιμασία", icon: Brush },
          { title: "Τελικό φινίρισμα", icon: FlaskConical },
        ]}
      />
      <ServicePageContent service={service} />
    </>
  );
}
