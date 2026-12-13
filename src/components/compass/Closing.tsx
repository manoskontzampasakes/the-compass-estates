"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HardHat, KeyRound, Layers, Plus } from "lucide-react";
import { homeImages } from "@/data/images";
import { principles } from "@/data/company";
import { journal } from "@/data/journal";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow, GoldButton, LineButton } from "@/components/compass/ui";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: HardHat,
    title: "Κατασκευές",
    text: "Κατασκευή κτιρίων για κατοικίες και μη, με σύγχρονα πρότυπα ποιότητας.",
    href: "/ypiresies/kataskevi-ktirion",
  },
  {
    icon: Layers,
    title: "Ανάπτυξη Ακινήτων",
    text: "Αξιοποίηση και ανάπτυξη ακινήτων με επενδυτική προοπτική.",
    href: "/ypiresies/anaptyxi-akiniton",
  },
  {
    icon: KeyRound,
    title: "Αγοραπωλησία & Διαχείριση",
    text: "Αγοραπωλησία ιδιόκτητων ακινήτων, καθώς και εκμίσθωση και διαχείριση ιδιόκτητων ή μισθωμένων ακινήτων.",
    href: "/ypiresies/diacheirisi-akiniton",
  },
] as const;

export function Approach() {
  return (
    <section className="relative overflow-hidden seam bg-night-850/45">
      <div className="grid lg:grid-cols-12">
        <ImageReveal
          wipe="right"
          className="relative min-h-[300px] sm:min-h-[400px] lg:col-span-4 lg:min-h-full"
        >
          <Image
            src={homeImages.services}
            alt="Γωνία σύγχρονου κτιρίου με πέτρινη επένδυση και ελιά"
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-[30%_center]"
          />
          <div className="absolute inset-y-0 right-0 hidden w-32 bg-gradient-to-l from-night-850 to-transparent lg:block" />
        </ImageReveal>

        <div className="px-5 py-20 sm:px-8 sm:py-24 lg:col-span-8 lg:px-14 lg:py-28 xl:pr-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <Reveal>
            <Eyebrow>Οι υπηρεσίες μας</Eyebrow>
            <h2 className="h-display mt-5 max-w-[22ch] text-[clamp(2.1rem,3.6vw,3.2rem)] text-mist">
              Μια ολοκληρωμένη προσέγγιση στο ακίνητο
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <li
                  key={service.title}
                  className={cn(
                    "md:px-7",
                    index === 0 && "md:pl-0",
                    index > 0 && "md:border-l md:border-white/[0.1]",
                  )}
                >
                  <Reveal delay={index * 100}>
                    <Link href={service.href} className="group block">
                      <Icon className="h-10 w-10 text-gold" strokeWidth={1} aria-hidden />
                      <h3 className="mt-5 text-[1.2rem] font-medium text-mist transition-colors duration-200 group-hover:text-gold-light">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mist/65">{service.text}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[13px] text-gold-light">
                        Περισσότερα
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          {/* Philosophy */}
          <div className="mt-16 border-t border-white/[0.08] pt-12">
            <Reveal>
              <Eyebrow className="text-mist/60">Η προσέγγισή μας</Eyebrow>
              <p className="mt-4 max-w-2xl font-display text-[1.35rem] font-light leading-snug text-mist sm:text-[1.6rem]">
                Πρώτα κατανοούμε το ακίνητο. Μετά αποφασίζουμε τι αξίζει να γίνει.
              </p>
            </Reveal>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {principles.map((principle, index) => (
                <li key={principle.step}>
                  <Reveal delay={index * 90}>
                    <span className="text-xs tracking-[0.24em] text-gold">{principle.step}</span>
                    <h3 className="mt-2 text-base font-medium text-mist">{principle.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist/55">
                      {principle.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journal() {
  return (
    <section className="seam py-20 sm:py-28">
      <div className="container-site">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Insights &amp; Real Estate Journal</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Σκέψεις για το ακίνητο
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-mist/60">
            Σύντομοι οδηγοί για ιδιοκτήτες και επενδυτές, από την πρώτη ιδέα ως
            τη λειτουργία ενός ακινήτου.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {journal.map((article, index) => (
            <li key={article.slug}>
              <Reveal delay={index * 90} className="h-full">
                <Link
                  href={`/journal/${article.slug}`}
                  className="group flex h-full flex-col border border-white/[0.08] bg-night-900/60 transition-[border-color,transform] duration-300 ease-premium hover:-translate-y-1 hover:border-gold/40"
                >
                  <ImageReveal wipe="up" delay={index * 90} className="relative aspect-[16/10]">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover brightness-[0.85] transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.05]"
                    />
                  </ImageReveal>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow text-[10px]">{article.kicker}</span>
                      <span className="text-[11px] text-mist/45">
                        {article.readingMinutes} λεπτά ανάγνωση
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.3rem] font-light leading-snug text-mist transition-colors duration-200 group-hover:text-gold-light lg:text-[1.4rem]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mist/60">{article.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[13px] text-gold-light">
                      Διαβάστε
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const faqs = [
  {
    question: "Ποιες υπηρεσίες παρέχει η THE COMPASS ESTATES;",
    answer:
      "Κινούμαστε σε τρεις άξονες που συνδέονται μεταξύ τους: κατασκευή κτιρίων, κατοικιών και επαγγελματικών χώρων, ανάπτυξη και αγοραπωλησία ακινήτων, και μίσθωση και διαχείριση ακινήτων. Έτσι ένα ακίνητο μπορεί να μείνει σε ένα σημείο επαφής, από τον σχεδιασμό ως την καθημερινή του λειτουργία.",
  },
  {
    question: "Πώς ξεκινά μια συνεργασία;",
    answer:
      "Με μια πρώτη συζήτηση, χωρίς δέσμευση. Μας περιγράφετε το ακίνητο ή την ιδέα σας, εξετάζουμε τα στοιχεία που υπάρχουν και σας λέμε με ειλικρίνεια τι βλέπουμε. Μόνο όταν το αντικείμενο, το κόστος και το χρονοδιάγραμμα είναι ξεκάθαρα, προχωράμε σε συμφωνία.",
  },
  {
    question: "Έχω οικόπεδο ή παλιό ακίνητο. Τι επιλογές έχω;",
    answer:
      "Ανάλογα με το ακίνητο, οι επιλογές μπορεί να είναι η ανέγερση με δικά σας κεφάλαια, η αντιπαροχή, η ανακαίνιση ή η αξιοποίησή του μέσω μίσθωσης. Η σωστή επιλογή εξαρτάται από τους όρους δόμησης, την κατάσταση του ακινήτου και τους δικούς σας στόχους, γι' αυτό την εξετάζουμε μαζί, περίπτωση προς περίπτωση.",
  },
  {
    question: "Τι είναι η αντιπαροχή;",
    answer:
      "Είναι η συμφωνία με την οποία ο ιδιοκτήτης παραχωρεί ποσοστό του οικοπέδου στον κατασκευαστή και, σε αντάλλαγμα, παίρνει έτοιμα διαμερίσματα ή χώρους στο νέο κτίριο. Τα ποσοστά, οι προδιαγραφές και οι χρόνοι παράδοσης ορίζονται γραπτά σε συμβολαιογραφική πράξη, ώστε να είναι σαφή για όλους από την αρχή.",
  },
  {
    question: "Ποια έγγραφα χρειάζονται για μια πρώτη εκτίμηση;",
    answer:
      "Για αρχή αρκούν η διεύθυνση, ο τύπος και το εμβαδόν του ακινήτου, και μερικές φωτογραφίες. Αν υπάρχουν, βοηθούν επίσης ο τίτλος ιδιοκτησίας, το τοπογραφικό, τα στοιχεία κτηματολογίου και τυχόν άδειες ή σχέδια. Δεν χρειάζεται να τα έχετε όλα από την πρώτη επικοινωνία.",
  },
  {
    question: "Αναλαμβάνετε και ανακαινίσεις;",
    answer:
      "Ναι. Αναλαμβάνουμε ανακαινίσεις και αναβαθμίσεις κατοικιών και επαγγελματικών χώρων, είτε πρόκειται για ένα διαμέρισμα είτε για ολόκληρο κτίριο που χρειάζεται νέα ζωή.",
  },
  {
    question: "Μπορείτε να διαχειριστείτε το ακίνητό μου;",
    answer:
      "Ναι. Αναλαμβάνουμε τη μίσθωση και τη διαχείριση ακινήτων, από την εύρεση μισθωτή ως την παρακολούθηση της συντήρησης, ώστε το ακίνητο να αποδίδει χωρίς να απασχολεί εσάς καθημερινά.",
  },
  {
    question: "Αναζητώ ακίνητο. Πώς μπορώ να ενημερωθώ;",
    answer:
      "Συμπληρώστε τη φόρμα επικοινωνίας επιλέγοντας «Αναζητώ ακίνητο» και περιγράψτε τι χρειάζεστε: περιοχή, τύπο και μέγεθος. Θα επικοινωνήσουμε μαζί σας όταν υπάρχει κάτι που ταιριάζει.",
  },
  {
    question: "Σε ποιες περιοχές δραστηριοποιείστε;",
    answer:
      "Η έδρα μας βρίσκεται στο Χαϊδάρι και η δραστηριότητά μας εστιάζει στην Αττική.",
  },
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="seam bg-night-850/45 py-20 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>Συχνές ερωτήσεις</Eyebrow>
          <h2 className="h-display mt-5 text-[clamp(2.1rem,3.6vw,3.2rem)] text-mist">
            Απαντήσεις σε βασικά ερωτήματα
          </h2>
          <p className="mt-6 max-w-sm text-[0.98rem] leading-[1.8] text-mist/65">
            Όσα ρωτούν συνήθως ιδιοκτήτες, αγοραστές και συνεργάτες πριν από
            την πρώτη συζήτηση, απαντημένα απλά.
          </p>
          <Link
            href="/epikoinonia"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-gold-light hover:text-gold"
          >
            Έχετε άλλη ερώτηση; Γράψτε μας
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Reveal>

        <Reveal delay={90} className="lg:col-span-8">
          <ul className="border-t border-white/[0.1]">
            {faqs.map((item, index) => {
              const isOpen = open === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;
              return (
                <li key={item.question} className="border-b border-white/[0.1]">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={cn(
                          "text-[1.02rem] transition-colors duration-200 sm:text-[1.1rem]",
                          isOpen ? "text-gold-light" : "text-mist group-hover:text-gold-light",
                        )}
                      >
                        {item.question}
                      </span>
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.14] transition-colors duration-200 group-hover:border-gold/60">
                        <Plus
                          className={cn(
                            "h-4 w-4 text-gold transition-transform duration-300 ease-premium",
                            isOpen && "rotate-45",
                          )}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-400 ease-premium",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-2xl pb-7 pr-14 text-[0.95rem] leading-[1.8] text-mist/65">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden seam">
      <ImageReveal wipe="fade" className="absolute inset-0 -z-10" scale>
        <Image
          src={homeImages.cta}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[20%_center]"
        />
      </ImageReveal>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night-950/30 via-night-950/60 to-night-950/85 max-lg:bg-night-950/70" />

      <div className="container-site py-20 sm:py-24 lg:py-16">
        <div className="ml-auto max-w-xl lg:mr-[4%]">
          <Reveal>
            <Eyebrow>Επικοινωνία</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2rem,3vw,2.75rem)] text-mist">
              Συζητήστε μαζί μας το επόμενο έργο σας
            </h2>
            <p className="mt-4 text-[1.02rem] leading-[1.75] text-mist/80">
              Είτε πρόκειται για κατασκευή, ανάπτυξη ή αξιοποίηση ακινήτου, η
              ομάδα μας είναι στη διάθεσή σας.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <GoldButton href="/epikoinonia">Επικοινωνία</GoldButton>
            <LineButton href="/diadikasia">Η διαδικασία</LineButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
