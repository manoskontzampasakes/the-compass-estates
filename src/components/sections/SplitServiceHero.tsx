import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";

export function SplitServiceHero({
  breadcrumbs,
  title,
  description,
  image,
  imageAlt,
  ctaHref = "/epikoinonia",
  ctaLabel = "Ζητήστε Προσφορά",
}: {
  breadcrumbs: Crumb[];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative isolate min-h-[52vh] overflow-hidden bg-charcoal pt-16 text-white sm:min-h-[60vh] sm:pt-[72px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/45" />
      <div className="relative mx-auto flex min-h-[52vh] max-w-site flex-col justify-end px-4 pb-10 pt-16 sm:min-h-[60vh] sm:px-6 sm:pb-14 sm:pt-20 lg:px-8">
        <Reveal direction="up">
          <div className="mb-4 [&_a]:text-white/70 [&_span]:text-white/90">
            <Breadcrumbs items={breadcrumbs} light />
          </div>
          <h1 className="max-w-3xl text-[clamp(1.75rem,6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          <Button asChild size="lg" className="mt-7 w-full sm:mt-8 sm:w-auto">
            <Link href={ctaHref}>
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
