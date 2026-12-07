import { SplitServiceHero } from "@/components/sections/SplitServiceHero";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { getServiceBySlug } from "@/data/services";
import { createMetadata } from "@/lib/seo";

const service = getServiceBySlug("dapeda-ependiseis")!;

export const metadata = createMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.href,
  image: service.image,
});

export default function FlooringPage() {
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
        image="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80"
        imageAlt="Σύγχρονες επενδύσεις σε χώρο υγιεινής"
        ctaHref="/epikoinonia?service=dapeda-ependiseis"
      />
      <ServicePageContent
        service={service}
        materialsGallery={[
          {
            label: "Δάπεδα",
            src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
            alt: "Ενδεικτική εικόνα δαπέδου",
          },
          {
            label: "Εσωτερικές επιφάνειες",
            src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
            alt: "Ενδεικτική εικόνα εσωτερικού",
          },
          {
            label: "Φινιρίσματα",
            src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
            alt: "Ενδεικτική εικόνα φινιρίσματος",
          },
          {
            label: "Επενδύσεις τοίχου",
            src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
            alt: "Ενδεικτική εικόνα επένδυσης",
          },
        ]}
      />
    </>
  );
}
