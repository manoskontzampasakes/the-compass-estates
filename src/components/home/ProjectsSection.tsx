import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { ArrowUpRight } from "lucide-react";

const layout = [
  "lg:col-span-7 min-h-[32rem] lg:min-h-[40rem]",
  "lg:col-span-5 min-h-[24rem] lg:min-h-[40rem]",
  "lg:col-span-5 min-h-[26rem]",
  "lg:col-span-7 min-h-[26rem]",
];

export function ProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <section id="erga" className="scroll-mt-24 bg-charcoal text-ivory section-pad">
      <div className="container-site">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bronze">
              Έργα & δυνατότητες
            </p>
            <h2 className="display mt-4 text-[clamp(2.3rem,4.6vw,4.15rem)]">
              Κάθε χώρος έχει μια διαφορετική ιστορία να αφηγηθεί.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <p className="text-base leading-relaxed text-ivory/75">
              Οι ανάγκες, τα χαρακτηριστικά και οι δυνατότητες κάθε ακινήτου
              διαμορφώνουν μια διαφορετική προσέγγιση. Εξερευνήστε ενδεικτικές
              κατευθύνσεις κατασκευής και αναβάθμισης χώρων.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/55">
              Οι εικόνες είναι ενδεικτικό υλικό και δεν παρουσιάζονται ως
              ολοκληρωμένα έργα της εταιρείας.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60} className={layout[index]}>
              <ProjectCard
                project={project}
                priority={index === 0}
                className="h-full min-h-[inherit]"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/erga"
            className="inline-flex items-center gap-2 text-sm tracking-wide text-ivory transition-colors hover:text-bronze"
          >
            Δείτε όλες τις κατευθύνσεις
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
          </Link>
        </div>
      </div>
    </section>
  );
}
