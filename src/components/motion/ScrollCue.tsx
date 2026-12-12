"use client";

import { cn } from "@/lib/utils";

export function ScrollCue({
  href = "#eisagosi",
  className,
  label = "Κύλιση",
}: {
  href?: string;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className={cn(
        "absolute bottom-8 right-8 z-10 hidden flex-col items-center gap-3 text-ivory/80 lg:flex",
        "transition-opacity duration-500 hover:text-ivory",
        className,
      )}
      aria-label={label}
    >
      <span className="text-[10px] uppercase tracking-[0.28em] [writing-mode:vertical-rl]">
        {label}
      </span>
      <span className="relative h-16 w-px overflow-hidden bg-ivory/25">
        <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-ivory/80" />
      </span>
    </a>
  );
}
