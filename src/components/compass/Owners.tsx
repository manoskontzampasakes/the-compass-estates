import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { homeImages } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow, GoldButton, LineButton } from "@/components/compass/ui";

const ownerTopics = [
  "Οικόπεδο ή παλαιό κτίριο με δυνατότητα ανάπτυξης",
  "Συνεργασία με αντιπαροχή ή άλλο σχήμα",
  "Ακίνητο που χρειάζεται αναβάθμιση πριν την εκμίσθωση",
  "Αξιολόγηση δυνατοτήτων πριν από κάθε απόφαση",
];

export function Owners() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-night-900">
      <div className="grid lg:grid-cols-12">
        <div className="relative z-10 px-5 py-20 sm:px-8 sm:py-28 lg:col-span-6 lg:py-32 lg:pl-12 lg:pr-16 xl:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <Reveal>
            <Eyebrow>Για ιδιοκτήτες ακινήτων</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Έχετε ένα ακίνητο;
              <br />
              Συζητήστε μαζί μας.
            </h2>
            <p className="mt-6 max-w-lg text-[1.02rem] leading-[1.8] text-mist/75">
              Ένα οικόπεδο, ένα παλαιό κτίριο ή ένα ακίνητο που δεν αξιοποιείται
              μπορεί να έχει περισσότερες δυνατότητες από όσες φαίνονται. Εξετάζουμε
              μαζί σας ποια κατεύθυνση έχει νόημα.
            </p>
          </Reveal>
          <ul className="mt-9 space-y-3.5">
            {ownerTopics.map((topic, index) => (
              <li key={topic}>
                <Reveal delay={100 + index * 80} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-gold/50">
                    <Check className="h-3 w-3 text-gold" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="text-[0.95rem] text-mist/80">{topic}</span>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={460} className="mt-11 flex flex-col gap-3 sm:flex-row">
            <GoldButton href="/epikoinonia?service=idioktitis">
              Συζητήστε για το ακίνητό σας
            </GoldButton>
            <LineButton href="/ypiresies/anaptyxi-akiniton">Ανάπτυξη ακινήτων</LineButton>
          </Reveal>
        </div>

        <ImageReveal
          wipe="left"
          className="relative min-h-[340px] sm:min-h-[460px] lg:col-span-6 lg:min-h-full"
        >
          <Image
            src={homeImages.hero}
            alt="Όψη σύγχρονης κατοικίας με φωτισμένους εξώστες το σούρουπο"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[82%_center]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-48 bg-gradient-to-r from-night-900 to-transparent lg:block" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-night-900 to-transparent lg:hidden" />
        </ImageReveal>
      </div>
    </section>
  );
}

export function AreaMap() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-night-950">
      <div className="absolute inset-0 lg:left-[30%]">
        <Image
          src={homeImages.map}
          alt=""
          fill
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="img-fade-left object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-transparent to-night-950/40 lg:hidden" />
      </div>

      {/* Headquarters marker. Only the registered seat is pinned. */}
      <div className="pointer-events-none absolute left-[62%] top-[44%] hidden lg:block">
        <span className="relative flex h-4 w-4 items-center justify-center">
          <span className="absolute h-14 w-14 rounded-full border border-gold/25" />
          <span className="absolute h-28 w-28 rounded-full border border-gold/10" />
          <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_6px_rgba(201,166,117,0.45)]" />
        </span>
        <span className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap border border-gold/30 bg-night-950/80 px-3 py-1.5 text-xs tracking-[0.08em] text-mist backdrop-blur-sm">
          Έδρα · Χαϊδάρι
        </span>
      </div>
      <p className="pointer-events-none absolute right-10 top-10 hidden text-sm tracking-[0.5em] text-mist/50 lg:block">
        ΑΤΤΙΚΗ
      </p>

      <div className="container-site relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-md">
          <Reveal>
            <Eyebrow>Περιοχή δραστηριότητας</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Πού συναντώνται
              <br />
              οι δυνατότητες
            </h2>
            <p className="mt-6 text-[1.02rem] leading-[1.8] text-mist/75">
              Εστίαση στην Αττική, με έδρα στο Χαϊδάρι, σε περιοχές με
              αναπτυξιακή δυναμική και προοπτική αξιοποίησης ακινήτων.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <dl className="mt-9 grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08]">
              <div className="bg-night-950/90 p-5">
                <dt className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                  Έδρα
                </dt>
                <dd className="mt-2 text-mist">Χαϊδάρι, Αττική</dd>
              </div>
              <div className="bg-night-950/90 p-5">
                <dt className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  Δραστηριότητα
                </dt>
                <dd className="mt-2 text-mist">Αττική</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-mist/45">
              Σχηματική απεικόνιση της περιοχής.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-9">
              <LineButton href="/epikoinonia" arrow className="border-gold/70">
                Η Περιοχή Δράσης
              </LineButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
