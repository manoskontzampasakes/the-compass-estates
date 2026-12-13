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

/** Homepage imagery. Hero and intro come from the approved comps; the rest is licensed photography (Unsplash License). */
export const homeImages = {
  hero: "/images/home/hero.jpg",
  about: "/images/home/about.jpg",
  lifecycle: photo("photo-1786624828906-4d18ef19db66", 1600),
  homes: photo("photo-1762180075273-0527bdc7fa85", 1200),
  apartments: photo("photo-1757780993465-7f1923296763", 1200),
  commercial: photo("photo-1760246964044-1384f71665b9", 1400),
  services: photo("photo-1767854507594-424e6a844672", 1400),
  owners: photo("photo-1749290756646-79266d27153a", 1800),
  cta: photo("photo-1557686583-560ae7baba2a", 2400),
  journalDevelopment: photo("photo-1730363856885-6f21a0b3a4ca", 1400),
  journalOwners: photo("photo-1781888688940-5730c3fd5baf", 1400),
  journalManagement: photo("photo-1758612853656-def5033bccb5", 1400),
} as const;
