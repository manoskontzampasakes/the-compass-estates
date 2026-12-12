"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { motion } from "@/lib/motion";

export function TextReveal({
  lines,
  as: Tag = "h1",
  className,
  lineClassName,
  emphasizeLast = false,
  delay = 0,
  active = true,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  emphasizeLast?: boolean;
  delay?: number;
  /** When false, stays hidden until parent flips to true. */
  active?: boolean;
}) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active || reduced) return;
    const id = window.setTimeout(() => setReady(true), 20);
    return () => window.clearTimeout(id);
  }, [active, reduced]);

  const show = active && (ready || reduced);

  return (
    <Tag className={cn(className)}>
      {lines.map((line, index) => {
        const isLast = index === lines.length - 1;
        return (
          <span key={`${index}-${line}`} className="block overflow-hidden">
            <span
              className={cn(
                "block transition-[opacity,transform] ease-premium",
                lineClassName,
                emphasizeLast && isLast && "font-medium italic",
                show
                  ? "translate-y-0 opacity-100"
                  : "translate-y-[110%] opacity-0",
              )}
              style={{
                transitionDuration: reduced
                  ? undefined
                  : `${motion.duration.reveal}ms`,
                transitionDelay: reduced
                  ? undefined
                  : `${delay + index * motion.stagger.loose}ms`,
              }}
            >
              {line}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
