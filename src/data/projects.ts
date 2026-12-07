import type { ServiceSlug } from "./services";

export type ProjectSegment = "katoikies" | "epaggelmatikoi" | "eidikes";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  scope: string[];
  category: ServiceSlug;
  categoryLabel: string;
  segment: ProjectSegment;
  /** Demo content only, not presented as completed company projects */
  isDemo: true;
  location?: string;
  coverImage: string;
  coverAlt: string;
  gallery: { src: string; alt: string }[];
  beforeAfter?: {
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  };
};

export const projects: Project[] = [
  {
    slug: "demo-thermomonosi-katoikia",
    title: "Ενδεικτική θερμομόνωση κατοικίας",
    summary:
      "Παράδειγμα εργασιών εξωτερικής θερμομόνωσης στο πλαίσιο ανακαίνισης όψης.",
    description:
      "Ενδεικτικό demo περιεχόμενο για θερμομόνωση ως μέρος ανακαίνισης. Δεν αντιπροσωπεύει ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Προετοιμασία εξωτερικών επιφανειών",
      "Εργασίες θερμομόνωσης όψης",
      "Τελική επένδυση επιφανειών",
    ],
    category: "thermomonoseis",
    categoryLabel: "Θερμομονώσεις",
    segment: "katoikies",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Κατοικία, ενδεικτική φωτογραφία ανακαίνισης",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
        alt: "Εξωτερική όψη κατοικίας",
      },
      {
        src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
        alt: "Λεπτομέρεια όψης",
      },
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
        alt: "Πρόσοψη κτιρίου",
      },
    ],
  },
  {
    slug: "demo-psevdorofi-salon",
    title: "Ενδεικτική ψευδοροφή εσωτερικού χώρου",
    summary:
      "Παράδειγμα εσωτερικής διαμόρφωσης με ψευδοροφή σε ανακαίνιση.",
    description:
      "Demo παρουσίαση εσωτερικής ανακαίνισης με γυψοσανίδα και ψευδοροφή. Το περιεχόμενο είναι ενδεικτικό.",
    scope: [
      "Διαμόρφωση ψευδοροφής",
      "Τοποθέτηση σκελετού και πλακών",
      "Ενσωμάτωση φωτισμού όπου χρειάζεται",
    ],
    category: "gypsosanides",
    categoryLabel: "Γυψοσανίδες",
    segment: "epaggelmatikoi",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Εσωτερικός χώρος, ενδεικτική φωτογραφία ανακαίνισης",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
        alt: "Ψευδοροφή σε εσωτερικό χώρο",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Ανανεωμένος εσωτερικός χώρος",
      },
    ],
  },
  {
    slug: "demo-mpanio-ependyseis",
    title: "Ενδεικτική ανανέωση χώρου υγιεινής",
    summary:
      "Παράδειγμα επενδύσεων σε χώρο υγιεινής στο πλαίσιο ανακαίνισης.",
    description:
      "Demo περιεχόμενο για αισθητική κατεύθυνση επενδύσεων δαπέδων και τοίχων σε ανακαίνιση. Δεν πρόκειται για πραγματικό ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Επένδυση δαπέδου",
      "Επένδυση τοίχων",
      "Φινίρισμα επιφανειών",
    ],
    category: "dapeda-ependiseis",
    categoryLabel: "Δάπεδα & Επενδύσεις",
    segment: "katoikies",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Χώρος υγιεινής, ενδεικτική φωτογραφία ανακαίνισης",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
        alt: "Επενδύσεις σε χώρο υγιεινής",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
        alt: "Υλικά δαπέδου",
      },
    ],
    beforeAfter: {
      before: {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
        alt: "Ενδεικτική εικόνα πριν, demo",
      },
      after: {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1000&q=80",
        alt: "Ενδεικτική εικόνα μετά, demo",
      },
    },
  },
  {
    slug: "demo-ikriomata-opsi",
    title: "Ενδεικτικές εργασίες ικριωμάτων",
    summary:
      "Παράδειγμα ικριωμάτων όταν η ανακαίνιση ή οι εργασίες όψης το απαιτούν.",
    description:
      "Demo παρουσίαση ικριωμάτων ως υποστήριξη εργασιών ανακαίνισης/όψης. Οι φωτογραφίες είναι ενδεικτικές και δεν αντιστοιχούν σε συγκεκριμένο έργο της εταιρείας.",
    scope: [
      "Τοποθέτηση ικριωμάτων",
      "Υποστήριξη εργασιών όψης",
      "Οργάνωση πρόσβασης σε ύψος",
    ],
    category: "ikriomata",
    categoryLabel: "Ικριώματα",
    segment: "eidikes",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Ικριώματα, ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80",
        alt: "Ικριώματα σε πρόσοψη",
      },
      {
        src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
        alt: "Εργασίες σε ύψος, ενδεικτική εικόνα",
      },
    ],
  },
  {
    slug: "demo-chromatismos-esoterikou",
    title: "Ενδεικτικός εσωτερικός χρωματισμός",
    summary:
      "Παράδειγμα ανανέωσης εσωτερικών χώρων με χρωματισμό σε ανακαίνιση.",
    description:
      "Ενδεικτικό demo για χρωματισμούς ως μέρος ανακαίνισης. Το υλικό είναι διακοσμητικό και δεν παρουσιάζεται ως ολοκληρωμένο έργο της εταιρείας.",
    scope: [
      "Προετοιμασία επιφανειών",
      "Εσωτερικός χρωματισμός",
      "Τελικό φινίρισμα",
    ],
    category: "chromatismoi",
    categoryLabel: "Χρωματισμοί",
    segment: "katoikies",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Χρωματισμός, ενδεικτική φωτογραφία ανακαίνισης",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1400&q=80",
        alt: "Χρωματισμός τοίχου",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Ανανεωμένος εσωτερικός χώρος",
      },
    ],
  },
  {
    slug: "demo-ydravliki-anakenisi",
    title: "Ενδεικτικές υδραυλικές εργασίες",
    summary:
      "Παράδειγμα υδραυλικών εργασιών στο πλαίσιο ανακαίνισης.",
    description:
      "Demo περιεχόμενο για υδραυλικές εργασίες ύδρευσης και αποχέτευσης σε ανακαίνιση. Δεν πρόκειται για τεκμηριωμένο έργο της εταιρείας.",
    scope: [
      "Εργασίες ύδρευσης",
      "Εργασίες αποχέτευσης",
      "Ένταξη σε πλαίσιο ανακαίνισης",
    ],
    category: "ydravlikes-egkatastaseis",
    categoryLabel: "Υδραυλικά",
    segment: "epaggelmatikoi",
    isDemo: true,
    coverImage:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
    coverAlt: "Υδραυλικές εργασίες, ενδεικτική φωτογραφία",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
        alt: "Υδραυλικές σωληνώσεις",
      },
      {
        src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
        alt: "Χώρος υγιεινής",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string) {
  if (!category || category === "all") return projects;
  return projects.filter(
    (p) => p.category === category || p.segment === category,
  );
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProjectBySlug(slug);
  if (!current) return projects.slice(0, limit);
  return projects
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aScore = a.category === current.category ? 1 : 0;
      const bScore = b.category === current.category ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, limit);
}

export const projectFilters = [
  { value: "all", label: "Όλα" },
  { value: "katoikies", label: "Κατοικίες" },
  { value: "epaggelmatikoi", label: "Επαγγελματικοί Χώροι" },
  { value: "eidikes", label: "Ειδικές Κατασκευές" },
] as const;
