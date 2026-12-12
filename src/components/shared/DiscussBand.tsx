import Link from "next/link";
import { cta } from "@/data/company";

export function DiscussBand({
  title = "Η επόμενη ιδέα σας μπορεί να ξεκινήσει εδώ.",
  text = "Πείτε μας τι έχετε στο μυαλό σας. Θα χαρούμε να γνωρίσουμε το έργο σας και να συζητήσουμε τις δυνατότητές του.",
  ctaLabel = cta.contact,
  href = "/epikoinonia",
}: {
  title?: string;
  text?: string;
  ctaLabel?: string;
  href?: string;
}) {
  return (
    <section className="bg-ivory text-charcoal">
      <div className="container-site grid items-end gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <h2 className="display text-[clamp(2.2rem,4.4vw,4rem)] lg:col-span-7">
          {title}
        </h2>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="max-w-sm text-base leading-relaxed text-muted">{text}</p>
          <Link
            href={href}
            className="mt-8 inline-flex h-12 items-center bg-charcoal px-6 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-bronze hover:text-charcoal"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
