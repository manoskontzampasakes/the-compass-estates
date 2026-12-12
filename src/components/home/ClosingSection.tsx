import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/images";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function ClosingSection() {
  return (
    <section className="bg-paper">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto w-full max-w-xl lg:ml-auto">
            <Reveal>
              <h2 className="display text-[clamp(2.3rem,4.4vw,4rem)]">
                Η επόμενη ιδέα σας μπορεί να ξεκινήσει εδώ.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                Πείτε μας τι έχετε στο μυαλό σας. Θα χαρούμε να γνωρίσουμε το
                έργο σας και να συζητήσουμε τις δυνατότητές του.
              </p>
              <Link
                href="/epikoinonia"
                className="mt-8 inline-flex h-12 items-center bg-charcoal px-6 text-sm font-medium tracking-wide text-ivory transition-colors duration-300 hover:bg-bronze hover:text-charcoal"
              >
                Επικοινωνήστε μαζί μας
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="relative min-h-[22rem] lg:min-h-[36rem]">
          <ImageReveal wipe="left" className="absolute inset-0 h-full w-full">
            <Image
              src={images.closing}
              alt="Κατοικία ανάμεσα σε δέντρα, με ήσυχη πρόσοψη και ζεστό φως"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
