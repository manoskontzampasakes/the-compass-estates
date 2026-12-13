import Image from "next/image";
import { Check } from "lucide-react";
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
    <section className="relative overflow-hidden seam">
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
            src={homeImages.owners}
            alt="Θέα της Αθήνας από ψηλά στο σούρουπο, με τον Λυκαβηττό και τη θάλασσα στο βάθος"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-y-0 left-0 hidden w-48 bg-gradient-to-r from-night-900 to-transparent lg:block" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-night-900 to-transparent lg:hidden" />
        </ImageReveal>
      </div>
    </section>
  );
}
