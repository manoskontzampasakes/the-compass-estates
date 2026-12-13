import Image from "next/image";
import { ProcessSection } from "@/components/home/ProcessSection";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { PageHero } from "@/components/shared/PageHero";
import { processSteps } from "@/data/company";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Πώς Ξεκινά ένα Έργο: η Διαδικασία Συνεργασίας",
  description:
    "Τα τέσσερα στάδια συνεργασίας με την THE COMPASS ESTATES: πρώτη επικοινωνία, κατανόηση του έργου, πρόταση κατεύθυνσης και υλοποίηση. Τι χρειάζεται σε κάθε βήμα.",
  path: "/diadikasia",
  image: images.process,
});

const stepHeadings = [
  "Ξεκινάμε ακούγοντας.",
  "Εξετάζουμε τι πραγματικά χρειάζεται.",
  "Διαμορφώνουμε το πλαίσιο της συνεργασίας.",
  "Η ιδέα περνά στην πράξη.",
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="Από την πρώτη συζήτηση στην υλοποίηση."
        lede="Κάθε έργο έχει τη δική του πορεία. Η διαδικασία μας βασίζεται στην κατανόηση των αναγκών, στη σαφή διαμόρφωση του αντικειμένου και στην οργανωμένη μετάβαση από την ιδέα στις εργασίες."
        image={images.process}
        imageAlt="Μεταλλικός σκελετός κτιρίου υπό κατασκευή"
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Διαδικασία" },
        ]}
      />

      <section className="seam section-pad">
        <div data-reveal className="container-site grid gap-12 lg:grid-cols-12">
          <div className="relative min-h-[24rem] overflow-hidden bg-night-950 lg:col-span-5">
            <Image
              src={images.study}
              alt="Ανοιχτή κουζίνα και καθιστικό με τουβλότοιχο"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <ol className="space-y-10 lg:col-span-6 lg:col-start-7">
            {processSteps.map((step, index) => (
              <li key={step.step} className="border-t border-white/15 pt-6">
                <p className="font-serif text-3xl text-gold">{step.step}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-gold">
                  {step.title}
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-[-0.03em]">
                  {stepHeadings[index]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-mist/70">
                  {step.detail}
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-gold">
                  {step.pointsLabel}
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-mist/70">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProcessSection id="vimata" showIntro={false} />
      <DiscussBand
        title="Κάθε σημαντικό έργο ξεκινά με μια συζήτηση."
        text="Πείτε μας τι σκέφτεστε να δημιουργήσετε ή να αλλάξετε. Θα χαρούμε να ακούσουμε την ιδέα σας."
        ctaLabel="Ξεκινήστε τη συζήτηση"
      />
    </>
  );
}
