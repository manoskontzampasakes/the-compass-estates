import { PageHero } from "@/components/shared/PageHero";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { ProjectBrowser } from "@/components/project/ProjectBrowser";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/seo";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = createMetadata({
  title: "Τύποι Έργων: Κατοικίες, Πολυκατοικίες, Ανακαινίσεις",
  description:
    "Οι τύποι έργων που αναλαμβάνει η THE COMPASS ESTATES: κατοικίες, κτίρια κατοικιών, αναβαθμίσεις και επαγγελματικοί χώροι.",
  path: "/erga",
  image: images.projectsHero,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Possibilities"
        title="Έργα με χαρακτήρα και διάρκεια."
        lede="Κάθε έργο διαμορφώνεται από τις ανάγκες, τα χαρακτηριστικά και τον σκοπό του ακινήτου. Εξερευνήστε διαφορετικές κατευθύνσεις κατασκευής και αναβάθμισης, από κατοικίες έως κτιριακούς και επαγγελματικούς χώρους."
        image={images.projectsHero}
        imageAlt="Λευκό κτίριο κατοικιών με μπαλκόνια"
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Έργα" },
        ]}
      />

      <section className="seam section-pad">
        <div className="container-site">
          <Reveal>
            <p className="max-w-2xl text-base leading-relaxed text-mist/70">
              Διαφορετικοί χώροι, διαφορετικές δυνατότητες. Δείτε πώς
              προσεγγίζουμε κάθε τύπο έργου, από την ιδέα ως την παράδοση.
            </p>
          </Reveal>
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
