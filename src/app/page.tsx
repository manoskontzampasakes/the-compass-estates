import { Hero } from "@/components/compass/Hero";
import { Intro, VisitorPaths, WhoWeAre } from "@/components/compass/Intro";
import { Lifecycle } from "@/components/compass/Lifecycle";
import { Properties, SelectedProjects } from "@/components/compass/Properties";
import { Owners } from "@/components/compass/Owners";
import { AtticaMap } from "@/components/compass/AtticaMap";
import { Approach, Faq, FinalCta, Journal } from "@/components/compass/Closing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "THE COMPASS ESTATES | Κατασκευές & Ανάπτυξη Ακινήτων",
  description:
    "Η THE COMPASS ESTATES – Constructions & Developments δραστηριοποιείται στην κατασκευή κτιρίων, στην ανάπτυξη και αγοραπωλησία ακινήτων και στην εκμίσθωση και διαχείριση ακινήτων στην Αττική.",
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <div className="text-mist">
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
