"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useInViewOnce<T extends HTMLElement>(
  threshold = 0.12,
  rootMargin = "0px 0px -8% 0px",
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduced) return;

    const node = ref.current;
    if (!node) return;

    let done = false;
    const activate = () => {
      if (done) return;
      done = true;
      setActive(true);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      if (rect.top < vh * 0.92 && rect.bottom > vh * 0.05) activate();
      else if (rect.bottom < vh * 0.05) activate();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) activate();
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    const fallback = window.setTimeout(onScroll, 120);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced, rootMargin, threshold]);

  return [ref, active || reduced];
}
