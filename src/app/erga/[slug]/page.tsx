import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return createMetadata({
    title: `${project.title} (Demo)`,
    description: project.summary,
    path: `/erga/${project.slug}`,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug);
  const gallery = project.gallery.length
    ? project.gallery
    : [{ src: project.coverImage, alt: project.coverAlt }];

  return (
    <>
      <section className="bg-white pt-[76px]">
        <div className="container-site py-10 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Αρχική", href: "/" },
              { label: "Έργα", href: "/erga" },
              { label: project.title },
            ]}
          />

          <div className="mb-6 rounded-btn border border-brand/25 bg-brand-soft px-4 py-3.5 text-sm">
            Αυτό είναι <strong>demo περιεχόμενο</strong> για παρουσίαση της
            δομής σελίδας έργου.
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-btn">
                <Image
                  src={gallery[0]!.src}
                  alt={gallery[0]!.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              {gallery.length > 1 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {gallery.slice(0, 4).map((image) => (
                    <div
                      key={image.src}
                      className="relative aspect-[4/3] overflow-hidden rounded-btn"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="20vw"
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-btn border border-charcoal/10 bg-surface p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                  Στοιχεία έργου
                </p>
                <h1 className="mt-3 text-2xl font-bold text-charcoal leading-snug">
                  {project.title}
                </h1>

                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">Κατηγορία</dt>
                    <dd className="mt-1 font-semibold text-charcoal">
                      {project.categoryLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Αντικείμενο εργασιών</dt>
                    <dd className="mt-2">
                      <ul className="space-y-1.5">
                        {project.scope.map((item) => (
                          <li key={item} className="flex gap-2 text-charcoal">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Περιγραφή</dt>
                    <dd className="mt-1 text-charcoal leading-relaxed">
                      {project.description}
                    </dd>
                  </div>
                </dl>

                <Button asChild className="mt-8 w-full">
                  <Link href={`/epikoinonia?service=${project.category}`}>
                    Ζητήστε Προσφορά
                  </Link>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-surface section-pad">
        <div className="container-site">
          <SectionHeading title="Σχετικές παρουσιάσεις" className="mb-8" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
