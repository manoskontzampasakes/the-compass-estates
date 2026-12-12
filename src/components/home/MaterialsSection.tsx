import Image from "next/image";
import Link from "next/link";
import { materials } from "@/data/materials";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function MaterialsSection() {
  return (
    <section id="ylika" className="scroll-mt-24 bg-paper section-pad">
      <div className="container-site">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
            Η σημασία της λεπτομέρειας
          </p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.9rem)]">
            Η ποιότητα ενός χώρου βρίσκεται και σε όσα δεν φαίνονται με την
            πρώτη ματιά.
          </h2>
          <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-muted">
            <p>
              Οι επιφάνειες, οι υφές, τα υλικά, το φως και οι αναλογίες
              επηρεάζουν τον τρόπο που αντιλαμβανόμαστε έναν χώρο.
            </p>
            <p>
              Μας ενδιαφέρει η συνοχή του αποτελέσματος. Κάθε επιλογή πρέπει να
              έχει λόγο ύπαρξης και να υπηρετεί τη συνολική λειτουργία και
              αισθητική του ακινήτου.
            </p>
            <p>
              Από τη γενική εικόνα μέχρι τις μικρότερες λεπτομέρειες, στόχος
              είναι να δημιουργείται ένα περιβάλλον που έχει χαρακτήρα και
              παραμένει ουσιαστικό στον χρόνο.
            </p>
          </div>
          <Link
            href="/epikoinonia"
            className="mt-8 inline-flex h-12 items-center bg-charcoal px-6 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-bronze hover:text-charcoal"
          >
            Συζητήστε τις ιδέες σας
          </Link>
          <p className="mt-4 text-sm text-muted">
            Ενδεικτική βιβλιοθήκη επιφανειών. Δεν πρόκειται για κατάλογο
            προμηθευτών ή εγκεκριμένων υλικών της εταιρείας.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {materials.map((material, index) => (
            <Reveal key={material.id} delay={index * 60}>
              <article className="group">
                <ImageReveal
                  wipe={index % 2 === 0 ? "up" : "left"}
                  delay={40}
                  className="aspect-[4/3] bg-charcoal"
                >
                  <Image
                    src={material.image}
                    alt={material.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                  />
                </ImageReveal>
                <h3 className="mt-5 font-serif text-2xl tracking-[-0.03em]">
                  {material.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {material.description}
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-bronze">
                  {material.application}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
