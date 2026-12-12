import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Primary call to action: warm gold fill, arrow nudges on hover. */
export function GoldButton({
  href,
  children,
  className,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "gold-fill group inline-flex h-[52px] items-center justify-center gap-3 px-7 text-[14px] font-medium text-night-950 shadow-[0_10px_30px_-12px_rgba(201,166,117,0.55)] transition-[filter,transform] duration-200 ease-premium hover:brightness-110 active:translate-y-px",
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-premium group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </Link>
  );
}

/** Secondary call to action: hairline frame that fills softly. */
export function LineButton({
  href,
  children,
  className,
  arrow = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-[52px] items-center justify-center gap-3 border border-mist/40 px-7 text-[14px] font-medium text-mist transition-colors duration-200 ease-premium hover:border-gold hover:bg-gold/10",
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 text-gold transition-transform duration-200 ease-premium group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      )}
    </Link>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

/** Short bronze rule used to separate a statement from its details. */
export function GoldRule({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-[2px] w-12 bg-gold", className)} />;
}

/** Marks stock or comp-derived imagery as indicative, per the brand's honesty rule. */
export function IndicativeTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute z-10 bg-night-950/70 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-mist/70 backdrop-blur-sm",
        className,
      )}
    >
      Ενδεικτική εικόνα
    </span>
  );
}
