/** Architectural reference photography. Each address is used once. */

export function photo(id: string, width = 2000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: photo("photo-1600585154340-be6161a56a0c", 2400),
  intro: photo("photo-1600607687939-ce8a6c25118c", 2000),
  editorial: photo("photo-1600210492486-724fe5c67fb0", 2200),
  closing: photo("photo-1572120360610-d971b9d7767c", 2000),
  about: photo("photo-1600585154526-990dced4db0d", 1800),
  aboutWide: photo("photo-1523217582562-09d0def993a6", 2000),
  contact: photo("photo-1600566753190-17f0baa2a6c3", 1600),
  process: photo("photo-1416331108676-a22ccb276e35", 2000),
  study: photo("photo-1600607687920-4e2a09cf159d", 1800),
  projectsHero: photo("photo-1449844908441-8829872d2607", 2000),
  servicesHero: photo("photo-1600566752355-35792bedcfea", 2000),
  companyHero: photo("photo-1564013799919-ab600027ffc6", 2000),
} as const;

/** Homepage imagery derived from the approved design comps (indicative). */
export const homeImages = {
  hero: "/images/home/hero.jpg",
  about: "/images/home/about.jpg",
  lifecycle: "/images/home/lifecycle.jpg",
  homes: "/images/home/card-homes.jpg",
  apartments: "/images/home/card-apartments.jpg",
  commercial: "/images/home/card-commercial.jpg",
  map: "/images/home/attica-map.jpg",
  services: "/images/home/services.jpg",
  cta: "/images/home/cta.jpg",
} as const;
