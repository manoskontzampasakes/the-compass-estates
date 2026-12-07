import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/shared/Reveal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Έργα",
  description:
    "Ενδεικτικές παρουσιάσεις εργασιών ανακαίνισης. Το περιεχόμενο σημειώνεται ως demo.",
  path: "/erga",
});

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        compact
        eyebrow="Portfolio"
        title="Τα Έργα μας"
        description="Παραδείγματα κατηγοριών εργασιών ανακαίνισης. Όλα τα έργα σε αυτή τη σελίδα είναι demo περιεχόμενο."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Ενδεικτική φωτογραφία χώρου"
        breadcrumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <section className="bg-white section-pad">
        <div className="container-site">
          <Reveal>
            <div className="mb-8 rounded-card border border-brand/25 bg-brand-soft px-4 py-3.5 text-sm text-charcoal">
              <strong className="text-brand">Σημείωση:</strong> Οι παρουσιάσεις
              είναι ενδεικτικές (demo) και δεν αντιπροσωπεύουν ολοκληρωμένα
              πραγματικά έργα της εταιρείας.
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ProjectGallery />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
