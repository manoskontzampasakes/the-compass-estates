import { HomeHero } from "@/components/sections/HomeHero";
import { HomeServices } from "@/components/sections/HomeServices";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ApproachSteps } from "@/components/sections/ApproachSteps";
import { CTASection } from "@/components/sections/CTASection";
import { company } from "@/data/company";
import { homeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: `${company.name} | Ανακαινίσεις & Κατασκευαστικές Εργασίες`,
  description:
    "Ολοκληρωμένες κατασκευαστικές λύσεις με έμφαση στην ποιότητα, τη λεπτομέρεια και την αξιοπιστία.",
  path: "/",
});

const interactiveServices = (() => {
  const bySlug = Object.fromEntries(homeServices.map((s) => [s.slug, s]));
  const order = [
    "thermomonoseis",
    "gypsosanides",
    "dapeda-ependiseis",
    "chromatismoi",
    "skyrodemata",
    "ydravlikes-egkatastaseis",
    "eidikes-kataskeves",
  ] as const;
  return order
    .map((slug) => bySlug[slug])
    .filter(Boolean)
    .map((s) => {
      if (s.slug === "skyrodemata") {
        return {
          ...s,
          shortTitle: "Σκυροδέματα & Ικριώματα",
          title: "Σκυροδέματα & Ικριώματα",
        };
      }
      if (s.slug === "gypsosanides") {
        return {
          ...s,
          shortTitle: "Γυψοσανίδες & Ψευδοροφές",
        };
      }
      if (s.slug === "ydravlikes-egkatastaseis") {
        return {
          ...s,
          shortTitle: "Υδραυλικές Εγκαταστάσεις",
        };
      }
      return s;
    });
})();

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServices services={interactiveServices} />
      <ProjectShowcase projects={projects} />
      <ApproachSteps />
      <CTASection />
    </>
  );
}
