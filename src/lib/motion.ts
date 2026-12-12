/** Shared motion tokens — keep timing coherent across the site. */
export const motion = {
  ease: "cubic-bezier(0.16, 1, 0.3, 1)",
  duration: {
    instant: 120,
    fast: 220,
    base: 400,
    reveal: 700,
    focal: 1100,
    cinematic: 1700,
  },
  stagger: {
    tight: 60,
    base: 90,
    loose: 130,
  },
} as const;
