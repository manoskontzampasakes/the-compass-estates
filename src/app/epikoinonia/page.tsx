import Image from "next/image";
import { company, placeholderContact } from "@/data/company";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { ContactFormWithQuery } from "./ContactFormWithQuery";

export const metadata = createMetadata({
  title: "Επικοινωνία",
  description:
    "Επικοινωνήστε με το THE COMPASS ESTATES και συζητήστε τις ανάγκες και τις δυνατότητες του ακινήτου σας.",
  path: "/epikoinonia",
  image: images.contact,
});

export default function ContactPage() {
  return (
    <section className="bg-paper pb-20 pt-28 sm:pt-32">
      <div className="container-site">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
          Contact
        </p>
        <h1 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5.5vw,4.8rem)]">
          Πείτε μας τι έχετε στο μυαλό σας.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Είτε σχεδιάζετε μια νέα κατασκευή είτε σκέφτεστε να αναβαθμίσετε ένα
          ακίνητο, το πρώτο βήμα είναι να γνωρίσουμε την ιδέα σας.
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Συμπληρώστε τα βασικά στοιχεία και περιγράψτε μας το έργο σας. Θα
          επικοινωνήσουμε μαζί σας εφόσον το αίτημα παραληφθεί επιτυχώς.
        </p>

        <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl tracking-[-0.03em]">
              Περιγράψτε μας το έργο σας.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Συμπληρώστε τα παρακάτω στοιχεία και δώστε μας μια πρώτη εικόνα για
              αυτό που θέλετε να δημιουργήσετε.
            </p>
            <div className="mt-8">
              <ContactFormWithQuery />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="font-serif text-2xl tracking-[-0.03em]">
              Ας ξεκινήσουμε από μια συζήτηση.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Μοιραστείτε μαζί μας τις ανάγκες, τις σκέψεις και τις προσδοκίες
              σας. Κάθε πληροφορία μπορεί να βοηθήσει στην καλύτερη κατανόηση
              του έργου.
            </p>
            <dl className="mt-8 space-y-6 border-t border-charcoal/15 pt-6 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                  Τηλέφωνο
                </dt>
                <dd className="mt-2 text-base">
                  {company.phone ? (
                    <a
                      href={formatPhoneHref(company.phone)}
                      className="hover:text-bronze"
                    >
                      {company.phone}
                    </a>
                  ) : (
                    placeholderContact.phone
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                  Email
                </dt>
                <dd className="mt-2 break-all text-base">
                  {company.email ? (
                    <a
                      href={`mailto:${company.email}`}
                      className="hover:text-bronze"
                    >
                      {company.email}
                    </a>
                  ) : (
                    placeholderContact.email
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                  Περιοχή δραστηριοποίησης
                </dt>
                <dd className="mt-2 text-base">
                  [Περιοχή δραστηριοποίησης — προς συμπλήρωση]
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                  Διεύθυνση
                </dt>
                <dd className="mt-2 text-base">
                  {company.address ?? placeholderContact.address}
                </dd>
              </div>
            </dl>
            <figure className="relative mt-10 aspect-[4/5] overflow-hidden bg-charcoal">
              <Image
                src={images.contact}
                alt="Σύγχρονη κατοικία με ξύλινη επένδυση και μεγάλα ανοίγματα"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
