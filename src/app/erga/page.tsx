import { PageHero } from "@/components/shared/PageHero";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { ProjectBrowser } from "@/components/project/ProjectBrowser";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Έργα & Κατευθύνσεις",
  description:
    "Εξερευνήστε ενδεικτικές κατευθύνσεις κατασκευής, κατοικιών, κτιρίων και αναβαθμίσεων χώρων.",
  path: "/erga",
  image: images.projectsHero,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Possibilities"
        title="Ενδεικτικές κατευθύνσεις για χώρους με προοπτική."
        lede="Κάθε έργο διαμορφώνεται από τις ανάγκες, τα χαρακτηριστικά και τον σκοπό του ακινήτου. Εξερευνήστε διαφορετικές κατευθύνσεις κατασκευής και αναβάθμισης, από κατοικίες έως κτιριακούς και επαγγελματικούς χώρους."
        image={images.projectsHero}
        imageAlt="Κατοικία με κεραμοσκεπή και ήσυχο κήπο, ενδεικτική φωτογραφία"
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <section className="bg-paper section-pad">
        <div className="container-site">
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            Διαφορετικοί χώροι. Διαφορετικές δυνατότητες. Οι εικόνες και οι
            παρουσιάσεις αποτελούν ενδεικτικό υλικό και δεν παρουσιάζονται ως
            ολοκληρωμένα έργα της εταιρείας.
          </p>
          <div className="mt-10">
            <ProjectBrowser />
          </div>
        </div>
      </section>

      <DiscussBand
        title="Έχετε στο μυαλό σας έναν παρόμοιο χώρο;"
        text="Πείτε μας τι θέλετε να δημιουργήσετε ή να αναβαθμίσετε και ας συζητήσουμε τις δυνατότητες του δικού σας ακινήτου."
        ctaLabel="Συζητήστε το έργο σας"
      />
    </>
  );
}
