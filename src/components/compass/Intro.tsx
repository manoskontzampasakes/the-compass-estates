import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChartColumnIncreasing,
  DraftingCompass,
  Handshake,
  HardHat,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { homeImages, photo } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow, GoldRule, LineButton } from "@/components/compass/ui";
import { cn } from "@/lib/utils";

const values = [
  { icon: HardHat, label: ["Κατασκευαστική", "Εξειδίκευση"] },
  { icon: ChartColumnIncreasing, label: ["Επενδυτική", "Ανάπτυξη"] },
  { icon: Handshake, label: ["Αξιοπιστία", "& Συνέπεια"] },
] as const;

const principles = [
  {
    icon: ShieldCheck,
    title: "Αξιοπιστία",
    text: "Συνέπεια σε κάθε στάδιο του έργου.",
  },
  {
    icon: DraftingCompass,
    title: "Τεχνική Εξειδίκευση",
    text: "Οργάνωση και ποιοτική κατασκευή.",
  },
  {
    icon: Leaf,
    title: "Προοπτική",
    text: "Ανάπτυξη με στόχο τη διαχρονική αξία.",
  },
] as const;

const journeys = [
  {
    audience: "Αγοραστές",
    statement: "Αναζητώ ακίνητο",
    action: "Δείτε ακίνητα",
    href: "#akinita",
    image: homeImages.homes,
    alt: "Σύγχρονη κατοικία με μεγάλα ανοίγματα",
    position: "center 45%",
  },
  {
    audience: "Ιδιοκτήτες",
    statement: "Έχω ακίνητο",
    action: "Συζητήστε μαζί μας",
    href: "/epikoinonia?service=idioktitis",
    image: homeImages.about,
    alt: "Λεπτομέρεια σύγχρονου κτιρίου με πέτρα και υαλοπίνακες",
    position: "center 40%",
  },
  {
    audience: "Συνεργάτες",
    statement: "Έχω κατασκευαστικό έργο",
    action: "Παρουσιάστε το έργο",
    href: "/epikoinonia?service=synergasia",
    image: photo("photo-1788163474900-3ef3152d27dc", 1200),
    alt: "Γερανός πάνω από κτίριο υπό κατασκευή",
    position: "center 35%",
  },
] as const;

/** Company identity: one statement on the left, three principles on the right. */
export function WhoWeAre() {
  return (
    <section
      aria-labelledby="poioi-eimaste"
      className="pb-12 pt-16 sm:pb-14 sm:pt-20 lg:pt-24"
    >
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
        <Reveal className="lg:col-span-5 lg:pr-12">
          <Eyebrow>Ποιοι είμαστε</Eyebrow>
          <h2
            id="poioi-eimaste"
            className="h-display mt-5 text-[clamp(1.9rem,2.6vw,2.45rem)] text-mist"
          >
            Ολοκληρωμένες λύσεις στον χώρο του ακινήτου.
          </h2>
          <GoldRule className="mt-7" />
        </Reveal>

        <ul className="grid gap-0 sm:grid-cols-3 lg:col-span-7">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className={cn(
                  "border-white/[0.1] py-6 sm:py-1 sm:pl-6 lg:pl-8",
                  index > 0 ? "border-t sm:border-l sm:border-t-0" : "sm:border-l-0 sm:pl-0 lg:border-l lg:pl-8",
                )}
              >
                <Reveal delay={90 + index * 90}>
                  <Icon className="h-9 w-9 text-gold lg:h-10 lg:w-10" strokeWidth={1} aria-hidden />
                  <h3 className="mt-5 text-[1.1rem] font-medium text-mist lg:text-[1.2rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[22ch] text-[0.95rem] leading-relaxed text-mist/65">
                    {item.text}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Three image-led entry points for buyers, owners and partners. */
export function VisitorPaths() {
  return (
    <section aria-label="Πώς μπορούμε να βοηθήσουμε" className="pb-16 pt-4 sm:pb-20">
      <div className="container-site">
        <ul className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {journeys.map((item, index) => (
            <li key={item.audience}>
              <Reveal delay={index * 110} className="h-full">
                <Link
                  href={item.href}
                  className="group relative flex h-[220px] overflow-hidden border border-white/[0.1] transition-colors duration-500 ease-premium hover:border-gold/70 focus-visible:border-gold sm:h-[240px] lg:h-[250px]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1100ms] ease-premium group-hover:scale-[1.06]"
                    style={{ objectPosition: item.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-950/95 via-night-950/55 to-night-950/15" />
                  <div className="absolute inset-0 bg-gradient-to-r from-night-950/60 to-transparent" />
                  <div className="relative mt-auto flex w-full items-end justify-between gap-4 p-6 lg:p-7">
                    <div className="min-w-0">
                      <p className="eyebrow text-[10px]">{item.audience}</p>
                      <h3 className="mt-2 font-display text-[1.5rem] font-light leading-tight text-mist lg:text-[clamp(1.45rem,1.75vw,1.7rem)]">
                        {item.statement}
                      </h3>
                      <p className="mt-2 text-[13px] text-mist/70 transition-colors duration-300 group-hover:text-gold-light">
                        {item.action}
                      </p>
                    </div>
                    <span className="gold-fill flex h-11 w-11 shrink-0 items-center justify-center text-night-950 transition-transform duration-300 ease-premium group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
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

export function Intro() {
  return (
    <section id="eisagosi" className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-0">
        <ImageReveal
          wipe="right"
          className="relative aspect-[4/3.4] w-full sm:aspect-[16/11] lg:col-span-6 lg:aspect-auto lg:h-[min(760px,82vh)]"
        >
          <Image
            src={homeImages.about}
            alt="Λεπτομέρεια σύγχρονου κτιρίου με επένδυση πέτρας και υαλοπίνακες στο φως του απογεύματος"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-y-0 right-0 hidden w-40 bg-gradient-to-l from-night-900 to-transparent lg:block" />
        </ImageReveal>

        <div className="px-5 sm:px-8 lg:col-span-6 lg:px-14 xl:px-16">
          <Reveal>
            <Eyebrow>The Compass Estates</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2rem,2.85vw,2.75rem)] text-mist">
              Κατασκευάζουμε,
              <br />
              Αναπτύσσουμε, Αξιοποιούμε
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="mt-7 max-w-xl text-[1.02rem] leading-[1.8] text-mist/80">
              Η THE COMPASS ESTATES – CONSTRUCTIONS &amp; DEVELOPMENTS
              δραστηριοποιείται στον χώρο των κατασκευών και της ανάπτυξης
              ακινήτων, προσφέροντας ολοκληρωμένες λύσεις που συνδυάζουν τεχνική
              αρτιότητα, επενδυτική προοπτική και μακροχρόνια αξία.
            </p>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-[1.8] text-mist/60">
              Από την αξιολόγηση μιας ευκαιρίας έως την κατασκευή, την εκμίσθωση
              και τη διαχείριση, κάθε στάδιο εξετάζεται ως μέρος ενός ενιαίου
              κύκλου, με έναν υπεύθυνο για τη συνολική εικόνα.
            </p>
            <GoldRule className="mt-9" />
          </Reveal>

          <ul className="mt-9 grid grid-cols-3 border-white/[0.1]">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <li
                  key={value.label.join(" ")}
                  className={index > 0 ? "border-l border-white/[0.1] pl-4 sm:pl-7" : "pr-4 sm:pr-7"}
                >
                  <Reveal delay={160 + index * 90}>
                    <Icon className="h-9 w-9 text-gold sm:h-10 sm:w-10" strokeWidth={1} aria-hidden />
                    <p className="mt-4 text-[0.9rem] leading-snug text-mist sm:text-[1.05rem]">
                      {value.label[0]}
                      <br />
                      {value.label[1]}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal delay={420}>
            <LineButton href="/etaireia" arrow className="mt-11 border-gold/70">
              Περισσότερα για εμάς
            </LineButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
