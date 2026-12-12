"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { ProjectCard } from "@/components/project/ProjectCard";
import { DiscussBand } from "@/components/shared/DiscussBand";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Reveal } from "@/components/shared/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";

export function ProjectStory({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  const relatedService = getServiceBySlug(project.service);

  return (
    <>
      <section className="relative min-h-[70vh] overflow-hidden bg-charcoal">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: project.focal }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/25" />
      </section>

      <section className="bg-paper section-pad">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Breadcrumbs
              items={[
                { label: "Αρχική", href: "/" },
                { label: "Έργα", href: "/erga" },
                { label: project.title },
              ]}
            />
            <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-bronze">
              Project Direction
              {project.placeholder ? " · Ενδεικτικό υλικό" : ""}
            </p>
            <h1 className="display mt-4 text-[clamp(2.6rem,5vw,4.5rem)]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-12 space-y-10">
              <div>
                <h2 className="font-serif text-3xl tracking-[-0.03em]">
                  Η ιδέα πίσω από τον χώρο
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {project.idea}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-3xl tracking-[-0.03em]">
                  Η προσέγγιση
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                  {project.approach}
                </p>
              </div>
            </div>
          </Reveal>
          <aside className="border-t border-charcoal/15 pt-8 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:self-start lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <Reveal delay={100}>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                    Κατηγορία
                  </dt>
                  <dd className="mt-2 text-base">{project.categoryLabel}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                    Τύπος χώρου
                  </dt>
                  <dd className="mt-2 text-base">{project.title}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                    Ενδεικτικό αντικείμενο
                  </dt>
                  <dd className="mt-2">
                    <ul className="space-y-2">
                      {project.scope.map((item) => (
                        <li key={item} className="text-base leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                {relatedService ? (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-bronze">
                      Σχετική υπηρεσία
                    </dt>
                    <dd className="mt-2 text-base">
                      <Link
                        href={relatedService.href}
                        className="underline decoration-bronze underline-offset-4 hover:text-bronze"
                      >
                        {relatedService.title}
                      </Link>
                    </dd>
                  </div>
                ) : null}
              </dl>
              <Link
                href={`/epikoinonia?service=${project.service}`}
                className="mt-8 inline-flex h-12 items-center bg-charcoal px-6 text-sm font-medium tracking-wide text-ivory transition-colors duration-300 hover:bg-bronze hover:text-charcoal"
              >
                Συζητήστε το έργο σας
              </Link>
            </Reveal>
          </aside>
        </div>

        {project.gallery.length > 0 ? (
          <div className="container-site mt-16 grid gap-4 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <ImageReveal
                key={image.src}
                wipe={index % 2 === 0 ? "up" : "right"}
                delay={index * 60}
                className="aspect-[4/3] bg-charcoal"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            ))}
          </div>
        ) : null}
      </section>

      <section className="bg-ivory section-pad">
        <div className="container-site">
          <Reveal>
            <h2 className="font-serif text-4xl tracking-[-0.03em]">
              Σχετικές κατευθύνσεις
            </h2>
            <Link
              href="/erga"
              className="mt-3 inline-flex text-sm tracking-wide text-muted hover:text-charcoal"
            >
              Επιστροφή στα έργα
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProjectCard project={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DiscussBand
        title="Έχετε στο μυαλό σας έναν παρόμοιο χώρο;"
        text="Πείτε μας τι θέλετε να δημιουργήσετε ή να αναβαθμίσετε και ας συζητήσουμε τις δυνατότητες του δικού σας ακινήτου."
        ctaLabel="Συζητήστε το έργο σας"
      />
    </>
  );
}
