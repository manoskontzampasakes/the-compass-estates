import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

export function FeatureIconRow({
  items,
  className,
  variant = "circles",
}: {
  items: {
    title: string;
    description?: string;
    icon: LucideIcon;
  }[];
  className?: string;
  variant?: "circles" | "row";
}) {
  if (variant === "row") {
    return (
      <section className={cn("border-y border-charcoal/8 bg-white", className)}>
        <div className="mx-auto grid max-w-site gap-0 px-4 sm:px-6 lg:px-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 90} direction="up">
                <div
                  className={cn(
                    "flex gap-4 px-1 py-8 lg:py-10",
                    index < items.length - 1 &&
                      "lg:border-r lg:border-charcoal/10 lg:pr-8",
                    index > 0 && "lg:pl-8",
                  )}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn border border-brand/30 bg-brand-soft text-brand">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold tracking-wide text-charcoal">
                      {item.title}
                    </h3>
                    {item.description ? (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className={cn("bg-white section-pad", className)}>
      <div className="container-site">
        <div
          className={cn(
            "grid gap-8",
            items.length === 3
              ? "sm:grid-cols-3"
              : "sm:grid-cols-2 lg:grid-cols-4",
          )}
        >
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 80} direction="up">
                <div className="flex flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-charcoal/10 bg-surface text-brand shadow-soft sm:h-[72px] sm:w-[72px]">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-sm font-bold tracking-wide text-charcoal sm:text-base">
                    {item.title}
                  </h3>
                  {item.description ? (
                    <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
