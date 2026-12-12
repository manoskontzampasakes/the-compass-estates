"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { motion } from "@/lib/motion";

type Wipe = "up" | "left" | "right" | "fade";

const clipHidden: Record<Wipe, string> = {
  up: "inset(100% 0 0 0)",
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  fade: "inset(0 0 0 0)",
};

export function ImageReveal({
  children,
  className,
  wipe = "up",
  delay = 0,
  scale = true,
}: {
  children: ReactNode;
  className?: string;
  wipe?: Wipe;
  delay?: number;
  scale?: boolean;
}) {
  const [ref, active] = useInViewOnce<HTMLDivElement>(0.15, "0px 0px -6% 0px");

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      style={{
        clipPath: active ? "inset(0 0 0 0)" : clipHidden[wipe],
        transitionProperty: wipe === "fade" ? "opacity" : "clip-path",
        transitionDuration: `${motion.duration.focal}ms`,
        transitionTimingFunction: motion.ease,
        transitionDelay: active ? `${delay}ms` : undefined,
        opacity: wipe === "fade" ? (active ? 1 : 0) : undefined,
      }}
    >
      <div
        className={cn(
          "relative h-full min-h-[inherit] w-full transition-transform ease-premium",
          active || !scale ? "scale-100" : "scale-[1.06]",
        )}
        style={{
          transitionDuration: `${motion.duration.cinematic}ms`,
          transitionDelay: active ? `${delay + 80}ms` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
