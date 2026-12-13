import { Hero } from "@/components/compass/Hero";
import { Intro, VisitorPaths, WhoWeAre } from "@/components/compass/Intro";
import { Lifecycle } from "@/components/compass/Lifecycle";
import { Properties, SelectedProjects } from "@/components/compass/Properties";
import { Owners } from "@/components/compass/Owners";
import { AtticaMap } from "@/components/compass/AtticaMap";
import { Approach, Faq, FinalCta, Journal } from "@/components/compass/Closing";
import { createMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { homeFaqs } from "@/data/faq";
import { faqSchema, graph } from "@/lib/schema";

export const metadata = createMetadata({
  title: "THE COMPASS ESTATES | Κατασκευαστική Εταιρεία & Ανάπτυξη Ακινήτων στην Αττική",
  description:
    "Κατασκευαστική εταιρεία και εταιρεία ανάπτυξης ακινήτων με έδρα το Χαϊδάρι. Κατασκευή κατοικιών και πολυκατοικιών, ανακαινίσεις, αντιπαροχή, αξιοποίηση οικοπέδων, μίσθωση και διαχείριση ακινήτων στην Αττική.",
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <div className="text-mist">
      <JsonLd data={graph(faqSchema(homeFaqs))} />
      <Hero />
      <WhoWeAre />
      <VisitorPaths />
      <Intro />
      <Lifecycle />
      <Properties />
      <SelectedProjects />
      <Owners />
      <AtticaMap />
      <Approach />
      <Journal />
      <Faq />
      <FinalCta />
    </div>
  );
}
