/** Architectural reference photography. Each address is used once. */

export function photo(id: string, width = 2000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: photo("photo-1796152481054-268a62811dfd", 2400),
  intro: photo("photo-1796152480551-f3e8e58e6003", 2000),
  editorial: photo("photo-1796152478614-c92e343da39e", 2200),
  closing: photo("photo-1796797795278-c0be56262cd2", 2000),
  about: photo("photo-1796702708355-b86c7ca8f643", 1800),
  aboutWide: photo("photo-1796692129420-58eef293e810", 2000),
  contact: photo("photo-1795261399687-995cb4503689", 1600),
  process: photo("photo-1796410618348-83cece365c14", 2000),
  study: photo("photo-1796315550418-44b3d111bd1b", 1800),
  projectsHero: photo("photo-1796692129420-58eef293e810", 2000),
  servicesHero: photo("photo-1797001200039-8071a35709a8", 2000),
  companyHero: photo("photo-1794371184931-ed5a274029d2", 2000),
} as const;

/** Homepage imagery: licensed photography (Unsplash License). */
export const homeImages = {
  hero: photo("photo-1762811054947-605b20298615", 2400),
  about: photo("photo-1762811054950-b74e0a055c80", 1800),
  lifecycle: photo("photo-1786624828906-4d18ef19db66", 1600),
  homes: photo("photo-1762180075273-0527bdc7fa85", 1200),
  apartments: photo("photo-1757780993465-7f1923296763", 1200),
  commercial: photo("photo-1760246964044-1384f71665b9", 1400),
  services: photo("photo-1767854507594-424e6a844672", 1400),
  owners: photo("photo-1749290756646-79266d27153a", 1800),
  cta: photo("photo-1795276576063-8631ec5460b4", 2400),
  journalDevelopment: photo("photo-1730363856885-6f21a0b3a4ca", 1400),
  journalOwners: photo("photo-1781888688940-5730c3fd5baf", 1400),
  journalManagement: photo("photo-1758612853656-def5033bccb5", 1400),
} as const;
