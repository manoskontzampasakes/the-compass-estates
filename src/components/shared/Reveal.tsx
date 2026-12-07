"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "fade" | "scale";

const hiddenByDirection: Record<Direction, string> = {
  up: "translate-y-7 opacity-0",
  down: "-translate-y-7 opacity-0",
  left: "translate-x-8 opacity-0",
  right: "-translate-x-8 opacity-0",
  fade: "opacity-0",
  scale: "scale-[0.96] opacity-0",
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduceMotion(media.matches);
      if (media.matches) setVisible(true);
    };
    sync();
    media.addEventListener("change", sync);

    const node = ref.current;
    if (!node || media.matches) {
      return () => media.removeEventListener("change", sync);
    }

    const revealIfOnscreen = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfOnscreen()) {
      return () => media.removeEventListener("change", sync);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    // Fallback: if IO never fires (dev HMR / overflow quirks), reveal after a beat
    const fallback = window.setTimeout(() => {
      if (revealIfOnscreen()) observer.disconnect();
    }, 900);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      media.removeEventListener("change", sync);
    };
  }, [once]);

  return (
    <div
      ref={ref}
      className={cn(
        "will-change-transform transition-all duration-700 ease-premium",
        visible || reduceMotion
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenByDirection[direction],
        className,
      )}
      style={{ transitionDelay: reduceMotion ? undefined : `${delay}ms` }}
    >
      {children}
    </div>
  );
}
