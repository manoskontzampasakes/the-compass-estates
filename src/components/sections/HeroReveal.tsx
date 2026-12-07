"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Mount fade for hero copy, respects reduced motion */
export function HeroReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setReady(true);
      return;
    }
    const id = window.setTimeout(() => setReady(true), 40 + delay);
    return () => window.clearTimeout(id);
  }, [delay]);

  return (
    <div
      className={cn(
        "transition-all duration-800 ease-premium",
        ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className,
      )}
      style={{ transitionDuration: "800ms" }}
    >
      {children}
    </div>
  );
}
