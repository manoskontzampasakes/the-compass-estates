import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { PrinciplesSection } from "@/components/home/PrinciplesSection";
import { images } from "@/data/images";
import { aboutGuides, company, corporate, cta } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Η Εταιρεία",
  description:
    "Η THE COMPASS ESTATES ΜΟΝΟΠΡΟΣΩΠΗ Α.Ε. είναι κατασκευαστική εταιρεία και εταιρεία ανάπτυξης ακινήτων με έδρα το Χαϊδάρι Αττικής. Δείτε τι κάνουμε, πού δραστηριοποιούμαστε και πώς δουλεύουμε.",
  path: "/etaireia",
  image: images.companyHero,
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Η Εταιρεία"
        title="Δημιουργούμε χώρους με προοπτική."
        lede="Πιστεύουμε ότι κάθε ακίνητο μπορεί να εξελιχθεί όταν αντιμετωπίζεται με κατανόηση, σωστή κατεύθυνση και προσοχή στις λεπτομέρειες που κάνουν τη διαφορά."
        image={images.companyHero}
        imageAlt="Πανοραμική θέα της Αθήνας"
        crumbs={[
          { label: "Αρχική", href: "/" },
          { label: "Η Εταιρεία" },
        ]}
      />

      <section className="seam section-pad">
        <div data-reveal className="container-site grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl leading-snug tracking-[-0.03em] sm:text-4xl">
              Ποιοι είμαστε, με λίγα λόγια.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-[1.75] text-mist/70 lg:col-span-6 lg:col-start-7">
            <p className="text-mist/85">
              Η {corporate.legalName} είναι κατασκευαστική εταιρεία και εταιρεία
              ανάπτυξης ακινήτων με έδρα το Χαϊδάρι Αττικής. Κατασκευάζουμε
              κατοικίες και κτίρια, αναπτύσσουμε και αγοραπωλούμε ακίνητα, και
              αναλαμβάνουμε τη μίσθωση και τη διαχείρισή τους.
            </p>
            <p>
              Είμαστε νέα εταιρεία. Γι' αυτό δεν παρουσιάζουμε αριθμούς ή έργα
              που δεν μπορούμε να τεκμηριώσουμε. Αυτό που δεσμευόμαστε είναι ο
              τρόπος δουλειάς: κατανοούμε πρώτα τον σκοπό κάθε έργου και μετά
              εξετάζουμε τις λύσεις.
            </p>
            <p>
              Είτε πρόκειται για μια νέα κατοικία είτε για την αναβάθμιση ενός
              υφιστάμενου ακινήτου, η αφετηρία είναι η ίδια: να αναγνωρίσουμε τι
              χρειάζεται ο χώρος και τι θέλουμε να πετύχουμε μέσα από αυτόν.
            </p>
            <dl className="mt-8 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] text-sm sm:grid-cols-2">
              {[
                ["Επωνυμία", corporate.legalName],
                ["Έδρα", corporate.seat],
                ["Ίδρυση", "4 Δεκεμβρίου 2026"],
                ["Περιοχή δραστηριότητας", "Αττική"],
                ["Αντικείμενο", corporate.activity],
              ].map(([term, value]) => (
                <div
                  key={term}
                  className={`bg-night-900 px-5 py-4 ${term === "Αντικείμενο" ? "sm:col-span-2" : ""}`}
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-gold">{term}</dt>
                  <dd className="mt-1.5 leading-relaxed text-mist/85">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-reveal className="container-site mt-16 grid gap-4 lg:mt-24 lg:grid-cols-12">
          <figure className="relative aspect-[4/5] overflow-hidden bg-night-950 lg:col-span-5">
            <Image
              src={images.about}
              alt="Πρόσοψη κατοικίας με ξύλινες περσίδες"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </figure>
          <figure className="relative flex aspect-[4/5] items-end overflow-hidden bg-night-950 lg:col-span-7 lg:aspect-auto">
            <Image
              src={images.aboutWide}
              alt="Λευκό κτίριο κατοικιών με μπαλκόνια"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night-950/75 via-night-950/15 to-transparent" />
            <figcaption className="relative z-10 max-w-md p-8 font-serif text-3xl leading-snug text-mist sm:text-4xl">
              {company.tagline}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="seam bg-night-850/45 section-pad">
        <div data-reveal className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2.1rem,4vw,3.6rem)]">
              Δεν ξεκινάμε από μια έτοιμη λύση. Ξεκινάμε από τις σωστές
              ερωτήσεις.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-[1.75] text-mist/70 lg:col-span-6 lg:col-start-7">
            <p>
              Ποιες ανάγκες πρέπει να καλυφθούν; Πώς χρησιμοποιείται ο χώρος;
              Ποιες δυνατότητες υπάρχουν; Ποιοι περιορισμοί πρέπει να ληφθούν
              υπόψη;
            </p>
            <p>
              Οι απαντήσεις σε αυτά τα ερωτήματα βοηθούν να διαμορφωθεί μια
              προσέγγιση με πραγματικό νόημα για το συγκεκριμένο έργο.
            </p>
            <p>
              Για εμάς, η σωστή κατεύθυνση έχει σημασία όσο και η ίδια η
              υλοποίηση.
            </p>
          </div>
        </div>
      </section>

      <section className="seam section-pad">
        <div data-reveal className="container-site">
          <h2 className="display max-w-2xl text-[clamp(2.1rem,4vw,3.4rem)]">
            Τι μας καθοδηγεί
          </h2>
          <div data-reveal className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {aboutGuides.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-2xl tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PrinciplesSection />

      <section className="seam section-pad">
        <div data-reveal className="container-site max-w-3xl">
          <h2 className="display text-[clamp(2.1rem,4vw,3.5rem)]">
            Η κατεύθυνση έχει σημασία. Το αποτέλεσμα ακόμη περισσότερο.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mist/70">
            Το THE COMPASS ESTATES δημιουργήθηκε γύρω από μια απλή ιδέα: κάθε
            ακίνητο αξίζει να εξετάζεται με βάση τις πραγματικές του
            δυνατότητες.
          </p>
          <p className="mt-4 text-base leading-relaxed text-mist/70">
            Αυτός είναι ο τρόπος με τον οποίο προσεγγίζουμε κάθε νέα συζήτηση
            και κάθε πιθανό έργο.
          </p>
          <Link
            href="/epikoinonia"
            className="mt-8 inline-flex h-12 items-center gold-fill px-6 text-sm font-medium tracking-wide text-night-950 transition-colors hover:brightness-110"
          >
            Ας γνωριστούμε
          </Link>
        </div>
      </section>

      <DiscussBand ctaLabel={cta.contact} />
    </>
  );
}
