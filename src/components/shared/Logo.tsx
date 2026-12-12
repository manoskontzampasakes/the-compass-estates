import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Compass needle mark: a folded triangle read both as a north-pointing
 * needle and as a structure. Strokes draw once when `draw` is set.
 */
export function CompassMark({
  className,
  draw = false,
}: {
  className?: string;
  draw?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn(draw && "compass-draw", className)}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="cm-facet" x1="10" y1="56" x2="40" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C9A675" stopOpacity="0.04" />
          <stop offset="1" stopColor="#E2C89F" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="cm-stroke" x1="4" y1="58" x2="60" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#E2C89F" />
          <stop offset="0.55" stopColor="#F3EEE6" />
          <stop offset="1" stopColor="#C9A675" />
        </linearGradient>
      </defs>
      <path data-facet d="M37 5 L30.5 41 L5 57 Z" fill="url(#cm-facet)" />
      <path
        data-stroke
        pathLength={1}
        d="M37 5 L5 57 L30.5 41 L59 51 Z"
        stroke="url(#cm-stroke)"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
      <path
        data-stroke
        pathLength={1}
        d="M37 5 L30.5 41"
        stroke="url(#cm-stroke)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Logo({
  compact = false,
  draw = false,
  className,
}: {
  /** Kept for API compatibility; the mark is designed for dark grounds. */
  light?: boolean;
  compact?: boolean;
  draw?: boolean;
  className?: string;
}) {
  const word = cn(
    "font-display font-medium tracking-[0.12em]",
    compact ? "text-[0.92rem]" : "text-[1rem] sm:text-[1.16rem]",
  );
  return (
    <Link
      href="/"
      aria-label="THE COMPASS ESTATES — Μετάβαση στην αρχική σελίδα"
      className={cn(
        "group inline-flex items-center gap-3 text-mist sm:gap-3.5",
        className,
      )}
    >
      <CompassMark
        draw={draw}
        className={cn(
          "shrink-0 transition-transform duration-700 ease-premium group-hover:-rotate-[8deg]",
          compact ? "h-9 w-9" : "h-10 w-10 sm:h-12 sm:w-12",
        )}
      />
      <span className="flex flex-col leading-none">
        <span className={word}>THE COMPASS</span>
        <span className={cn(word, "mt-[3px]")}>ESTATES</span>
        <span className="mt-1.5 hidden text-[0.5rem] font-medium tracking-[0.3em] text-mist/60 sm:block">
          CONSTRUCTIONS &amp; DEVELOPMENTS
        </span>
      </span>
    </Link>
  );
}
