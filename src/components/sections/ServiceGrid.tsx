"use client";

import type { Service } from "@/data/services";
import { Reveal } from "@/components/shared/Reveal";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, i) => (
        <Reveal key={service.slug} delay={i * 70} direction="up">
          <ServiceCard service={service} />
        </Reveal>
      ))}
    </div>
  );
}
