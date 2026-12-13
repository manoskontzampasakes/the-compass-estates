"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
const cardinal = [
  { label: "N", angle: 0 },
  { label: "E", angle: 90 },
  { label: "S", angle: 180 },
  { label: "W", angle: 270 },
];

/**
 * Site-wide living backdrop: a slow compass rose that turns with time and
 * scroll, over a faint meridian grid. Purely decorative and fixed behind
 * content; static when reduced motion is requested.
 */
export function CompassBackdrop() {
  const rose = useRef<HTMLDivElement>(null);
  const needle = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const scroll = window.scrollY;
      const turn = t * 1.2 + scroll * 0.035;
      // The needle hunts for north, settling then drifting again.
      const swing = Math.sin(t * 0.45) * 9 + Math.sin(t * 1.3) * 2.5 - scroll * 0.01;
      // CSS transforms on their own layers: the GPU rotates the cached image, nothing repaints.
      if (rose.current) rose.current.style.transform = `rotate(${(turn % 360).toFixed(2)}deg)`;
      if (needle.current) needle.current.style.transform = `rotate(${swing.toFixed(2)}deg)`;
      if (grid.current) {
        grid.current.style.transform = `translate3d(0, ${-(scroll * 0.08) % 120}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night-900">
      {/* Warm and cool light pools */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_15%,rgba(201,166,117,0.07),transparent_70%),radial-gradient(50%_45%_at_10%_90%,rgba(80,110,140,0.08),transparent_70%)]" />

      {/* Meridian grid */}
      <div
        ref={grid}
        className="absolute -inset-y-[140px] inset-x-0 opacity-[0.35] will-change-transform"
        style={{
          backgroundImage:
            "linear-gradient(rgba(236,231,222,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(236,231,222,0.035) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage: "radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)",
        }}
      />

      {/* Compass rose */}
      <div className="absolute left-1/2 top-1/2 h-[150vmax] w-[150vmax] -translate-x-[22%] -translate-y-1/2 opacity-[0.11] sm:h-[120vmax] sm:w-[120vmax] lg:h-[110vmax] lg:w-[110vmax]">
      <div ref={rose} className="absolute inset-0 will-change-transform">
      <svg viewBox="0 0 1000 1000" className="h-full w-full" fill="none">
        <g>
          <circle cx="500" cy="500" r="470" stroke="#C9A675" strokeWidth="0.8" />
          <circle cx="500" cy="500" r="440" stroke="#C9A675" strokeWidth="0.5" strokeDasharray="2 6" />
          <circle cx="500" cy="500" r="300" stroke="#ECE7DE" strokeWidth="0.5" />
          <circle cx="500" cy="500" r="150" stroke="#ECE7DE" strokeWidth="0.4" />
          {ticks.map((deg) => (
            <line
              key={deg}
              x1="500"
              y1={deg % 45 === 0 ? 30 : deg % 15 === 0 ? 42 : 50}
              x2="500"
              y2="62"
              stroke="#C9A675"
              strokeWidth={deg % 45 === 0 ? 1.6 : 0.7}
              transform={`rotate(${deg} 500 500)`}
            />
          ))}
          {/* 8-point star */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d={deg % 90 === 0 ? "M500 80 L522 478 L500 500 L478 478 Z" : "M500 210 L512 488 L500 500 L488 488 Z"}
              stroke="#C9A675"
              strokeWidth="0.8"
              transform={`rotate(${deg} 500 500)`}
            />
          ))}
          {cardinal.map(({ label, angle }) => (
            <text
              key={label}
              x="500"
              y="118"
              textAnchor="middle"
              fill="#ECE7DE"
              fontSize="30"
              letterSpacing="4"
              transform={`rotate(${angle} 500 500)`}
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {label}
            </text>
          ))}
        </g>
      </svg>
      </div>
      <div ref={needle} className="absolute inset-0 will-change-transform">
      <svg viewBox="0 0 1000 1000" className="h-full w-full" fill="none">
        <g>
          <path d="M500 170 L518 500 L500 520 L482 500 Z" fill="#C9A675" fillOpacity="0.35" stroke="#E2C89F" strokeWidth="1" />
          <path d="M500 830 L514 500 L500 480 L486 500 Z" stroke="#ECE7DE" strokeWidth="0.8" />
          <circle cx="500" cy="500" r="7" fill="#C9A675" />
        </g>
      </svg>
      </div>
      </div>

      {/* Grain to keep large dark fields from banding */}
      <div className="grain absolute inset-0" />
    </div>
  );
}
