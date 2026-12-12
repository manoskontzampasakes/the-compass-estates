import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/shared/Breadcrumbs";

export function PageHero({
  title,
  lede,
  image,
  imageAlt,
  focal = "center 40%",
  crumbs,
  eyebrow,
  cta,
}: {
  title: string;
  lede?: string;
  image: string;
  imageAlt: string;
  focal?: string;
  crumbs: Crumb[];
  eyebrow?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <section className="relative flex min-h-[34rem] items-end bg-charcoal lg:min-h-[72vh] lg:max-h-[820px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: focal }}
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="container-site relative z-10 pb-12 pt-32 sm:pb-16 lg:pb-20">
        <Breadcrumbs items={crumbs} light />
        {eyebrow ? (
          <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={`display max-w-4xl text-[clamp(2.6rem,6vw,5rem)] text-ivory ${eyebrow ? "mt-4" : "mt-6"}`}
        >
          {title}
        </h1>
        {lede ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {lede}
          </p>
        ) : null}
        {cta ? (
          <Link
            href={cta.href}
            className="mt-8 inline-flex h-12 items-center bg-bronze px-6 text-sm font-medium tracking-wide text-charcoal transition-colors hover:bg-ivory"
          >
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
