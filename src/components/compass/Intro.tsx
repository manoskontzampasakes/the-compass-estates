import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChartColumnIncreasing,
  Handshake,
  HardHat,
  KeyRound,
  Search,
  Building,
} from "lucide-react";
import { homeImages } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow, GoldRule, LineButton } from "@/components/compass/ui";

const values = [
  { icon: HardHat, label: ["Κατασκευαστική", "Εξειδίκευση"] },
  { icon: ChartColumnIncreasing, label: ["Επενδυτική", "Ανάπτυξη"] },
  { icon: Handshake, label: ["Αξιοπιστία", "& Συνέπεια"] },
] as const;

const paths = [
  {
    icon: Search,
    audience: "Αγοραστές",
    statement: "Αναζητώ ακίνητο",
    action: "Δείτε ακίνητα",
    href: "#akinita",
  },
  {
    icon: KeyRound,
    audience: "Ιδιοκτήτες",
    statement: "Έχω ακίνητο",
    action: "Συζητήστε μαζί μας",
    href: "/epikoinonia?service=idioktitis",
  },
  {
    icon: Building,
    audience: "Συνεργάτες",
    statement: "Έχω κατασκευαστικό έργο",
    action: "Παρουσιάστε το έργο",
    href: "/epikoinonia?service=synergasia",
  },
] as const;

export function VisitorPaths() {
  return (
    <section aria-label="Πώς μπορούμε να βοηθήσουμε" className="bg-night-900 pb-6 pt-14 sm:pt-16">
      <div className="container-site">
        <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {paths.map((path, index) => {
            const Icon = path.icon;
            return (
              <li key={path.audience} className="bg-night-900">
                <Reveal delay={index * 90} className="h-full">
                  <Link
                    href={path.href}
                    className="group relative flex h-full flex-col gap-6 p-7 transition-colors duration-300 ease-premium hover:bg-night-850 lg:p-9"
                  >
                    <span className="flex items-center justify-between">
                      <span className="eyebrow text-[10px]">{path.audience}</span>
                      <ArrowUpRight
                        className="h-5 w-5 text-mist/40 transition-[color,transform] duration-300 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                        strokeWidth={1.25}
                      />
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/40">
                        <Icon className="h-5 w-5 text-gold" strokeWidth={1.25} aria-hidden />
                      </span>
                      <span className="font-display text-[1.35rem] font-light leading-tight text-mist lg:text-[1.55rem]">
                        {path.statement}
                      </span>
                    </span>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm text-gold-light">
                      <span className="relative">
                        {path.action}
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-premium group-hover:scale-x-100" />
                      </span>
                      <span aria-hidden>→</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <section id="eisagosi" className="relative scroll-mt-24 bg-night-900 py-20 sm:py-28 lg:py-32">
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
