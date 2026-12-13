import Image from "next/image";
import { company, corporate } from "@/data/company";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { ContactFormWithQuery } from "./ContactFormWithQuery";

export const metadata = createMetadata({
  title: "Επικοινωνία: Συζητήστε το Έργο ή το Ακίνητό σας",
  description:
    "Στείλτε μας το έργο ή το ακίνητό σας: κατασκευή, ανακαίνιση, αξιοποίηση οικοπέδου, αναζήτηση ή διαχείριση ακινήτου στην Αττική. Η φόρμα παίρνει λίγα λεπτά.",
  path: "/epikoinonia",
  image: images.contact,
});

export default function ContactPage() {
  return (
    <section className="seam pb-20 pt-28 sm:pt-32">
      <div data-reveal className="container-site">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
          Contact
        </p>
        <h1 className="display mt-4 max-w-3xl text-[clamp(2.6rem,5.5vw,4.8rem)]">
          Πείτε μας τι έχετε στο μυαλό σας.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-mist/70 sm:text-lg">
          Είτε σχεδιάζετε μια νέα κατασκευή είτε σκέφτεστε να αναβαθμίσετε ένα
          ακίνητο, το πρώτο βήμα είναι να γνωρίσουμε την ιδέα σας.
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-mist/70">
          Συμπληρώστε τα βασικά στοιχεία και περιγράψτε μας το έργο σας. Θα
          επικοινωνήσουμε μαζί σας εφόσον το αίτημα παραληφθεί επιτυχώς.
        </p>

        <div className="mt-14 grid items-start gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl tracking-[-0.03em]">
              Περιγράψτε μας το έργο σας.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-mist/70">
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
            <p className="mt-3 text-sm leading-relaxed text-mist/70">
              Μοιραστείτε μαζί μας τις ανάγκες, τις σκέψεις και τις προσδοκίες
              σας. Κάθε πληροφορία μπορεί να βοηθήσει στην καλύτερη κατανόηση
              του έργου.
            </p>
            <dl className="mt-8 space-y-6 border-t border-white/15 pt-6 text-sm">
              {company.phone && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  Τηλέφωνο
                </dt>
                <dd className="mt-2 text-base">
                  <a href={formatPhoneHref(company.phone)} className="hover:text-gold">
                    {company.phone}
                  </a>
                </dd>
              </div>
              )}
              {company.email && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  Email
                </dt>
                <dd className="mt-2 break-all text-base">
                  <a href={`mailto:${company.email}`} className="hover:text-gold">
                    {company.email}
                  </a>
                </dd>
              </div>
              )}
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  Περιοχή δραστηριοποίησης
                </dt>
                <dd className="mt-2 text-base">
                  Αττική
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  Έδρα
                </dt>
                <dd className="mt-2 text-base">
                  {company.address ?? corporate.seat}
                </dd>
              </div>
            </dl>
            <figure className="relative mt-10 aspect-[4/5] overflow-hidden bg-night-950">
              <Image
                src={images.contact}
                alt="Πεζόδρομος με νεοκλασικά κτίρια"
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
