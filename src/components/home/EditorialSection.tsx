import Image from "next/image";
import { images } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";

export function EditorialSection() {
  return (
    <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-charcoal text-ivory">
      <Image
        src={images.editorial}
        alt="Ζεστό εσωτερικό με δρύινο δάπεδο, λιτή επίπλωση και φυσικό φως"
        fill
        sizes="100vw"
        className="object-cover object-[center_60%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/25" />
      <div className="container-site relative z-10 pb-14 pt-32 sm:pb-20">
        <Reveal>
          <h2 className="display max-w-4xl text-[clamp(2.4rem,5vw,4.6rem)]">
            Δεν δημιουργούμε απλώς χώρους. Αναζητούμε τις δυνατότητές τους.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80">
            Μια κατοικία, ένα κτίριο ή ένας επαγγελματικός χώρος αποκτά
            πραγματική αξία όταν ανταποκρίνεται στον σκοπό για τον οποίο
            δημιουργήθηκε. Αυτή είναι η σκέψη πίσω από κάθε προσέγγιση του THE
            COMPASS ESTATES.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
