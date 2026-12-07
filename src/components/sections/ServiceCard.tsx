import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      href={service.href}
      className={cn(
        "group relative block min-h-[260px] overflow-hidden rounded-card shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/10 transition-opacity duration-500 group-hover:from-ink/98" />
      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Μάθετε περισσότερα
        </p>
        <h3 className="pr-10 text-lg font-bold leading-snug text-white">
          {service.shortTitle}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-white/80 opacity-0 transition-all duration-300 group-hover:opacity-100">
          {service.summary}
        </p>
      </div>
      <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-brand group-hover:bg-brand">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
