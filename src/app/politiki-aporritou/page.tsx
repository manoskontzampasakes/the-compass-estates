import Link from "next/link";
import { company, placeholderContact } from "@/data/company";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Πολιτική Απορρήτου",
  description:
    "Πώς συλλέγονται και χρησιμοποιούνται τα προσωπικά δεδομένα μέσω του website του THE COMPASS ESTATES.",
  path: "/politiki-aporritou",
});

export default function PrivacyPage() {
  const email = company.email ?? placeholderContact.email;

  return (
    <article className="bg-paper pb-24 pt-28 sm:pt-32">
      <div className="container-site">
        <div className="max-w-3xl">
          <h1 className="display text-[clamp(2.4rem,5vw,4.2rem)]">
            Πολιτική Απορρήτου
          </h1>
          <div className="mt-10 space-y-8 text-base leading-relaxed text-muted">
            <p>
              Η προστασία των προσωπικών σας δεδομένων είναι σημαντική. Η
              παρούσα πολιτική περιγράφει τον τρόπο με τον οποίο συλλέγονται και
              χρησιμοποιούνται οι πληροφορίες που παρέχετε μέσω του website του
              THE COMPASS ESTATES.
            </p>

            <section>
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-charcoal">
                01 — Ποια δεδομένα συλλέγονται
              </h2>
              <p className="mt-3">
                Μέσω της φόρμας επικοινωνίας ενδέχεται να συλλέγονται στοιχεία
                όπως το ονοματεπώνυμο, το τηλέφωνο, η διεύθυνση email, η περιοχή
                του ακινήτου, ο τύπος του έργου, το στάδιο του έργου, οι
                πληροφορίες που περιλαμβάνονται στο μήνυμά σας και τυχόν αρχεία
                που επιλέγετε να επισυνάψετε.
              </p>
              <p className="mt-3">
                Επιπλέον, ενδέχεται να συλλέγονται τεχνικές πληροφορίες που είναι
                απαραίτητες για τη λειτουργία, την ασφάλεια και τη βελτίωση του
                website, ανάλογα με τις τεχνολογίες που χρησιμοποιούνται.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-charcoal">
                02 — Γιατί χρησιμοποιούνται τα δεδομένα
              </h2>
              <p className="mt-3">Τα στοιχεία που παρέχετε μπορούν να χρησιμοποιηθούν για:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Την παραλαβή και εξέταση του αιτήματός σας.</li>
                <li>
                  Την επικοινωνία μαζί σας σχετικά με το έργο που περιγράψατε.
                </li>
                <li>Την παροχή πληροφοριών σχετικά με τις υπηρεσίες.</li>
                <li>Τη διαχείριση και την ασφάλεια της επικοινωνίας.</li>
              </ul>
              <p className="mt-3">
                Δεν πρέπει να χρησιμοποιούνται για διαφορετικούς σκοπούς χωρίς
                την κατάλληλη νόμιμη βάση.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-charcoal">
                03 — Προστασία και πρόσβαση
              </h2>
              <p className="mt-3">
                Τα προσωπικά δεδομένα πρέπει να είναι προσβάσιμα μόνο από
                εξουσιοδοτημένα πρόσωπα και να προστατεύονται με κατάλληλα
                τεχνικά και οργανωτικά μέτρα.
              </p>
              <p className="mt-3">
                Η πραγματική αποθήκευση, οι υπηρεσίες τρίτων και οι χρόνοι
                διατήρησης πρέπει να αποτυπώνονται με ακρίβεια στην τελική
                πολιτική μετά από νομικό έλεγχο.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-charcoal">
                04 — Δικαιώματα χρήστη
              </h2>
              <p className="mt-3">
                Ανάλογα με την εφαρμοστέα νομοθεσία και τις προϋποθέσεις της,
                μπορείτε να ζητήσετε πρόσβαση στα προσωπικά σας δεδομένα,
                διόρθωση, διαγραφή, περιορισμό επεξεργασίας ή να ασκήσετε άλλα
                σχετικά δικαιώματα.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl tracking-[-0.03em] text-charcoal">
                05 — Επικοινωνία
              </h2>
              <p className="mt-3">
                Για ερωτήσεις σχετικά με την επεξεργασία προσωπικών δεδομένων
                μπορείτε να επικοινωνήσετε μέσω των επίσημων στοιχείων
                επικοινωνίας της εταιρείας
                {company.email ? (
                  <>
                    {" "}
                    στο{" "}
                    <a
                      href={`mailto:${email}`}
                      className="text-charcoal underline decoration-bronze underline-offset-4"
                    >
                      {email}
                    </a>
                  </>
                ) : (
                  <> ({email})</>
                )}
                .
              </p>
            </section>

            <p className="border-t border-charcoal/10 pt-6 text-sm">
              Το παρόν κείμενο αποτελεί αρχικό περιεχόμενο και όχι επιβεβαιωμένη
              νομική γνωμάτευση. Πριν από οριστική δημοσίευση απαιτείται νομικός
              έλεγχος, επιβεβαίωση των πραγματικών ροών δεδομένων και συμπλήρωση
              των στοιχείων του υπευθύνου επεξεργασίας.
            </p>

            <p>
              <Link
                href="/epikoinonia"
                className="text-charcoal underline decoration-bronze underline-offset-4"
              >
                Επιστροφή στην επικοινωνία
              </Link>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
