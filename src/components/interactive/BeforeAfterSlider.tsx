"use client";

import { useCallback, useId, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Reusable comparison slider. Mount only with verified paired photographs.
 * Do not publish fabricated project transformations.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className,
  beforeLabel = "Πριν",
  afterLabel = "Μετά",
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const node = track.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, next)));
  }, []);

  return (
    <div
      ref={track}
      className={cn(
        "relative aspect-[16/10] touch-none select-none overflow-hidden bg-night-950",
        className,
      )}
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        setFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return;
        setFromClientX(event.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 70vw"
        className="object-cover"
        draggable={false}
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 70vw"
          className="object-cover"
          draggable={false}
        />
      </div>

      <div
        className="absolute inset-y-0 z-10 w-px bg-night-850/70"
        style={{ left: `${position}%` }}
        aria-hidden
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-mist/70 bg-night-950/80 text-mist">
          <span className="h-3 w-3 rotate-45 border-b border-r border-mist/80" />
        </span>
      </div>

      <span className="absolute left-4 top-4 z-10 bg-night-950/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-mist">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 z-10 bg-night-950/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-mist">
        {afterLabel}
      </span>

      <label className="sr-only" htmlFor={id}>
        Σύγκριση πριν και μετά
      </label>
      <input
        id={id}
        type="range"
        min={8}
        max={92}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="absolute inset-x-4 bottom-4 z-20 h-2 cursor-ew-resize appearance-none bg-transparent"
        aria-valuetext={`${Math.round(position)}%`}
      />
    </div>
  );
}
