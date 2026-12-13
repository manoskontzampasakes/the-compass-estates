"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll reveal for any element marked `data-reveal`: its direct children
 * rise in, staggered, the first time it enters the viewport. Content is visible
 * until this runs, so nothing stays hidden without JavaScript.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"),
    );
    const vh = window.innerHeight;
    const pending: HTMLElement[] = [];
    for (const node of nodes) {
      const rect = node.getBoundingClientRect();
      // Already on screen: show at once so nothing flickers.
      if (rect.top < vh * 0.9 && rect.bottom > 0) node.dataset.revealed = "";
      else pending.push(node);
    }
    document.documentElement.dataset.motion = "";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
