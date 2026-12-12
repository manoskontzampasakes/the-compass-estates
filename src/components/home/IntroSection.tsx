import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function IntroSection() {
  return (
    <section id="eisagosi" className="scroll-mt-24 bg-paper section-pad">
      <div className="container-site">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              Η προσέγγισή μας
            </p>
            <h2 className="display mt-5 text-[clamp(2.3rem,4.6vw,4.25rem)]">
              Κάθε έργο ξεκινά με μια καλύτερη κατανόηση του χώρου.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
            <p className="text-base leading-[1.75] text-muted sm:text-[1.0625rem]">
              Ένας χώρος δεν ορίζεται μόνο από τα τετραγωνικά του. Ορίζεται από
              τον τρόπο που χρησιμοποιείται, από τις ανάγκες των ανθρώπων που
              τον κατοικούν και από τις δυνατότητες που μπορεί να αποκτήσει.
            </p>
            <p className="mt-5 text-base leading-[1.75] text-muted sm:text-[1.0625rem]">
              Στο THE COMPASS ESTATES αντιμετωπίζουμε κάθε ακίνητο ως μια
              ξεχωριστή περίπτωση. Ακούμε τι χρειάζεστε, εξετάζουμε τον
              χαρακτήρα και τις προοπτικές του χώρου και αναζητούμε την
              κατάλληλη κατεύθυνση για το έργο.
            </p>
            <p className="mt-5 text-base leading-[1.75] text-muted sm:text-[1.0625rem]">
              Γιατί μια σωστή κατασκευή ή αναβάθμιση δεν αφορά μόνο το τελικό
              αποτέλεσμα. Αφορά και τις αποφάσεις που οδηγούν σε αυτό.
            </p>
            <Link
              href="/etaireia"
              className="mt-8 inline-flex h-12 items-center border border-charcoal/20 px-6 text-sm font-medium tracking-wide text-charcoal transition-colors hover:border-bronze hover:bg-bronze hover:text-charcoal"
            >
              Γνωρίστε την εταιρεία
            </Link>
          </Reveal>
        </div>

        <ImageReveal className="mt-16 lg:mt-24" wipe="up" delay={80}>
          <figure className="relative aspect-[16/10] bg-charcoal sm:aspect-[16/8]">
            <Image
              src={images.intro}
              alt="Εσωτερικός χώρος με διπλό ύψος, ξύλο και μεγάλα ανοίγματα"
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-[center_60%]"
            />
          </figure>
        </ImageReveal>
      </div>
    </section>
  );
}
