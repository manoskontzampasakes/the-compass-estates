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
    <section className="relative flex min-h-[32rem] items-end overflow-hidden bg-night-950 lg:min-h-[72vh] lg:max-h-[820px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="hero-settle object-cover"
        style={{ objectPosition: focal }}
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/70 to-night-950/30 sm:hidden" />
      <div className="container-site relative z-10 pb-12 pt-32 sm:pb-16 lg:pb-20">
        <div className="hero-rise" style={{ animationDelay: "120ms" }}>
          <Breadcrumbs items={crumbs} light />
        </div>
        {eyebrow ? (
          <p style={{ animationDelay: "220ms" }} className="hero-rise mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light sm:tracking-[0.28em] sm:text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h1
          style={{ animationDelay: "320ms" }}
          className={`hero-rise display max-w-4xl text-[clamp(2.3rem,6vw,5rem)] text-mist ${eyebrow ? "mt-4" : "mt-6"}`}
        >
          {title}
        </h1>
        {lede ? (
          <p style={{ animationDelay: "460ms" }} className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-mist/85 sm:text-lg">
            {lede}
          </p>
        ) : null}
        {cta ? (
          <Link
            href={cta.href}
            style={{ animationDelay: "580ms" }}
            className="hero-rise mt-8 inline-flex h-12 items-center bg-gold px-6 text-sm font-medium tracking-wide text-night-950 transition-colors hover:brightness-110"
          >
            {cta.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
