import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, House, ShoppingBag } from "lucide-react";
import { homeImages } from "@/data/images";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Eyebrow, GoldButton, IndicativeTag } from "@/components/compass/ui";

const categories = [
  {
    icon: House,
    title: "Κατοικίες",
    text: "Σύγχρονες κατοικίες υψηλών προδιαγραφών με αρχιτεκτονική ταυτότητα.",
    tags: ["Μονοκατοικίες", "Πολυεπίπεδες", "Κατοικίες με κήπο"],
    image: homeImages.homes,
    alt: "Σύγχρονη κατοικία με πισίνα και θερμό φωτισμό το σούρουπο",
    href: "/ypiresies/kataskevi-katoikion",
  },
  {
    icon: Building2,
    title: "Πολυκατοικίες",
    text: "Ανάπτυξη σύγχρονων κτιριακών συγκροτημάτων.",
    tags: ["Οικιστικά κτίρια", "Συγκροτήματα", "Αντιπαροχή"],
    image: homeImages.apartments,
    alt: "Σύγχρονη πολυκατοικία με εμφανές σκυρόδεμα και μπαλκόνια",
    href: "/ypiresies/kataskevi-ktirion",
  },
  {
    icon: ShoppingBag,
    title: "Επαγγελματικά Ακίνητα",
    text: "Χώροι υψηλής λειτουργικότητας και εμπορικής αξίας.",
    tags: ["Γραφεία", "Καταστήματα", "Μικτές χρήσεις"],
    image: homeImages.commercial,
    alt: "Επαγγελματικό κτίριο με γυάλινη όψη το σούρουπο",
    href: "/ypiresies/anaptyxi-akiniton",
  },
] as const;

export function Properties() {
  return (
    <section
      id="akinita"
      className="scroll-mt-24 border-t border-white/[0.06] bg-night-900 py-20 sm:py-28"
    >
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>Επενδυτικές δυνατότητες</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Ακίνητα με προοπτική
            </h2>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.75] text-mist/70">
              Οι κατηγορίες ακινήτων στις οποίες εστιάζουμε, από την κατοικία
              έως τον επαγγελματικό χώρο.
            </p>
          </Reveal>
          <Reveal delay={90}>
            <Link
              href="/epikoinonia?service=anazitisi"
              className="group inline-flex items-center gap-3 text-sm text-gold-light"
            >
              <span className="relative">
                Δείτε τις δυνατότητες
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-300 ease-premium group-hover:scale-x-100" />
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {categories.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <Reveal delay={index * 100} className="h-full">
                  <Link
                    href={item.href}
                    className="group relative flex h-full flex-col overflow-hidden border border-white/[0.08] bg-night-850 transition-[border-color,transform] duration-300 ease-premium hover:-translate-y-1 hover:border-gold/40"
                  >
                    <ImageReveal wipe="up" delay={index * 100} className="relative aspect-[16/10]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night-850 to-transparent" />
                      <IndicativeTag className="right-3 top-3" />
                    </ImageReveal>
                    <div className="flex flex-1 flex-col px-6 pb-6 pt-2">
                      <div className="flex items-center gap-3.5">
                        <Icon className="h-7 w-7 text-gold" strokeWidth={1} aria-hidden />
                        <h3 className="text-[1.3rem] font-medium text-mist">{item.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-mist/65">{item.text}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="border border-white/[0.1] px-2.5 py-1 text-[11px] tracking-[0.04em] text-mist/60"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <span className="gold-fill mt-6 inline-flex h-10 w-10 items-center justify-center self-end text-night-950 transition-transform duration-200 ease-premium group-hover:translate-x-1">
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                        <span className="sr-only">Περισσότερα για {item.title}</span>
                      </span>
                    </div>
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

/** Selected work. Entries are placeholders until the company publishes real projects. */
export function SelectedProjects() {
  const items = projects.filter((project) => project.featured).slice(0, 3);
  const list = items.length >= 3 ? items : projects.slice(0, 3);

  return (
    <section className="border-t border-white/[0.06] bg-night-850 py-20 sm:py-28">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Επιλεγμένα έργα</Eyebrow>
            <h2 className="h-display mt-5 text-[clamp(2.1rem,3.8vw,3.4rem)] text-mist">
              Η κατεύθυνση των έργων μας
            </h2>
          </Reveal>
          <Reveal delay={90} className="lg:col-span-5">
            <p className="text-[0.95rem] leading-[1.75] text-mist/65">
              Ως νέα εταιρεία, παρουσιάζουμε εδώ την κατεύθυνση και τον τύπο των
              έργων που αναλαμβάνουμε. Οι εικόνες είναι ενδεικτικές και θα
              αντικατασταθούν με πραγματικά έργα μόλις ολοκληρωθούν.
            </p>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-12">
          {list.map((project, index) => (
            <li
              key={project.slug}
              className={index === 0 ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}
            >
              <Reveal delay={index * 100} className="h-full">
                <Link
                  href={`/erga/${project.slug}`}
                  className="group relative block h-full overflow-hidden"
                >
                  <ImageReveal
                    wipe="up"
                    delay={index * 100}
                    className={
                      index === 0
                        ? "relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]"
                        : "relative aspect-[16/9] lg:aspect-auto lg:h-[268px]"
                    }
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes={index === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
                      className="object-cover brightness-[0.72] saturate-[0.85] transition-transform duration-[1200ms] ease-premium group-hover:scale-[1.04]"
                      style={{ objectPosition: project.focal }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-night-950/20 to-transparent" />
                    <IndicativeTag className="left-4 top-4" />
                    <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                      <p className="eyebrow text-[10px]">{project.categoryLabel}</p>
                      <h3 className="mt-2 font-display text-[1.5rem] font-light text-mist lg:text-[1.8rem]">
                        {project.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-2 text-sm text-gold-light">
                        Δείτε την προσέγγιση
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.5} />
                      </span>
                    </div>
                  </ImageReveal>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
          <GoldButton href="/erga">Όλα τα έργα</GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
