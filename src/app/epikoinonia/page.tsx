import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { createMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { ContactFormWithQuery } from "./ContactFormWithQuery";

export const metadata = createMetadata({
  title: "Επικοινωνία & Αίτημα Προσφοράς",
  description:
    "Επικοινωνήστε με τη The Compass Estates ή υποβάλετε αίτημα προσφοράς για την ανακαίνισή σας.",
  path: "/epikoinonia",
});

export default function ContactPage() {
  return (
    <section className="min-h-[calc(100svh-4rem)] pt-16 sm:pt-[72px]">
      <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2">
        <div className="relative flex flex-col justify-center overflow-hidden bg-charcoal px-5 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=70)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-charcoal/75" aria-hidden />
          <div className="relative z-10 max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand">
              Επικοινωνία
            </p>
            <h1 className="mt-3 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold tracking-[-0.02em]">
              Επικοινωνήστε μαζί μας
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Καλέστε μας ή συμπληρώστε τη φόρμα. Θα σας απαντήσουμε για τα
              επόμενα βήματα της ανακαίνισής σας.
            </p>

            <ul className="mt-10 space-y-5">
              <li>
                <a
                  href={formatPhoneHref(company.phone)}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-white/55">
                      Τηλέφωνο
                    </span>
                    <span className="text-lg font-semibold transition group-hover:text-brand">
                      {company.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-white/55">
                      Email
                    </span>
                    <span className="break-all text-lg font-semibold transition group-hover:text-brand">
                      {company.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-white/55">
                    Διεύθυνση
                  </span>
                  <span className="text-lg font-semibold">{company.address}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center bg-white px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto w-full max-w-lg">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-charcoal">
              Ζήτηση Προσφοράς
            </h2>
            <p className="mt-2 text-sm text-muted">
              Συμπληρώστε τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας.
            </p>
            <div className="mt-8">
              <ContactFormWithQuery />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
