export type ServiceSlug =
  | "thermomonoseis"
  | "gypsosanides"
  | "dapeda-ependiseis"
  | "chromatismoi"
  | "eidikes-kataskeves"
  | "ikriomata"
  | "skyrodemata"
  | "ydravlikes-egkatastaseis"
  | "eidikes-ypiresies";

export type Service = {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  href: string;
  summary: string;
  description: string;
  applications: string[];
  process?: string[];
  benefits?: string[];
  materials?: string[];
  faqs?: { question: string; answer: string }[];
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  seoTitle: string;
  seoDescription: string;
  showOnHome: boolean;
  categoryGroup?: "concrete-scaffolding" | "specialized";
};

const img = {
  insulation:
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
  drywall:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  flooring:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  painting:
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1600&q=80",
  specialized:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80",
  scaffolding:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
  concrete:
    "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1600&q=80",
  plumbing:
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=80",
  interior:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  facade:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
  ceiling:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  bathroom:
    "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1600&q=80",
};

const commonFaqs = {
  quote: {
    question: "Πώς γίνεται η προσφορά;",
    answer:
      "Μετά από μια σύντομη συζήτηση για τις ανάγκες του χώρου σας, προχωράμε σε αξιολόγηση και σας παρουσιάζουμε πρόταση εργασιών. Τα τελικά στοιχεία εξαρτώνται από την κατάσταση του χώρου και το εύρος της παρέμβασης.",
  },
  duration: {
    question: "Πόσο διαρκεί μια ανακαίνιση;",
    answer:
      "Εξαρτάται από την έκταση των εργασιών και τις ιδιαιτερότητες του χώρου. Μετά την αξιολόγηση μπορούμε να δώσουμε πιο σαφή εικόνα για τον χρόνο.",
  },
  combine: {
    question: "Μπορούν να συνδυαστούν διαφορετικές εργασίες;",
    answer:
      "Ναι. Συχνά μια ανακαίνιση περιλαμβάνει περισσότερες από μία κατηγορίες εργασιών. Συζητάμε μαζί σας τι χρειάζεται και οργανώνουμε τη σειρά εκτέλεσης.",
  },
};

export const services: Service[] = [
  {
    slug: "thermomonoseis",
    title: "Εξωτερική θερμομόνωση",
    shortTitle: "Θερμομονώσεις",
    href: "/ypiresies/thermomonoseis",
    summary:
      "Εργασίες εξωτερικής θερμομόνωσης ως μέρος ανακαίνισης ή αναβάθμισης όψης.",
    description:
      "Στο πλαίσιο ανακαινίσεων αναλαμβάνουμε και εργασίες εξωτερικής θερμομόνωσης. Κάθε περίπτωση εξετάζεται ξεχωριστά, ανάλογα με την κατάσταση των επιφανειών και τις ανάγκες του κτιρίου.",
    applications: [
      "Ανακαινίσεις όψεων",
      "Κατοικίες και επαγγελματικοί χώροι",
      "Συμπληρωματικές εργασίες αναβάθμισης",
    ],
    process: [
      "Εκτίμηση των επιφανειών",
      "Προετοιμασία και εφαρμογή",
      "Φινίρισμα όψης",
    ],
    faqs: [
      {
        question: "Είναι κατάλληλη η θερμομόνωση για κάθε κτίριο;",
        answer:
          "Όχι πάντα. Αξιολογούμε τις επιφάνειες και τις συνθήκες του έργου πριν προχωρήσουμε σε πρόταση.",
      },
      commonFaqs.duration,
      commonFaqs.quote,
    ],
    image: img.insulation,
    imageAlt: "Ενδεικτική εικόνα εργασιών όψης",
    gallery: [
      { src: img.insulation, alt: "Ενδεικτική εικόνα θερμομόνωσης" },
      { src: img.facade, alt: "Ενδεικτική εικόνα όψης" },
      { src: img.specialized, alt: "Ενδεικτική εικόνα εργασιών" },
    ],
    seoTitle: "Θερμομονώσεις | The Compass Estates",
    seoDescription:
      "Εργασίες εξωτερικής θερμομόνωσης στο πλαίσιο ανακαινίσεων. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "gypsosanides",
    title: "Γυψοσανίδες, χωρίσματα & ψευδοροφές",
    shortTitle: "Γυψοσανίδες",
    href: "/ypiresies/gypsosanides",
    summary:
      "Εσωτερικές διαμορφώσεις με γυψοσανίδα για πιο λειτουργικούς και σύγχρονους χώρους.",
    description:
      "Στις ανακαινίσεις εσωτερικών χώρων αναλαμβάνουμε χωρίσματα, επενδύσεις και ψευδοροφές με γυψοσανίδα. Στόχος είναι η καθαρή οργάνωση του χώρου, χωρίς περιττές περιπλοκές.",
    applications: [
      "Αναδιατάξεις εσωτερικών χώρων",
      "Ψευδοροφές",
      "Χωρίσματα και επενδύσεις",
    ],
    process: [
      "Καταγραφή αναγκών",
      "Τοποθέτηση και διαμόρφωση",
      "Προετοιμασία για φινίρισμα",
    ],
    faqs: [
      {
        question: "Μπορεί να αλλάξει η διάταξη ενός χώρου;",
        answer:
          "Σε πολλές περιπτώσεις ναι, ανάλογα με τη δομή και τις δυνατότητες του ακινήτου. Το εξετάζουμε μαζί σας πριν από την έναρξη.",
      },
      {
        question: "Γίνονται ψευδοροφές σε ανακαίνιση;",
        answer:
          "Ναι, όπου χρειάζεται. Συχνά αποτελούν μέρος μιας συνολικής εσωτερικής ανακαίνισης.",
      },
      commonFaqs.combine,
    ],
    image: img.drywall,
    imageAlt: "Ενδεικτική εικόνα εσωτερικής διαμόρφωσης",
    gallery: [
      { src: img.drywall, alt: "Ενδεικτική εικόνα εσωτερικού χώρου" },
      { src: img.ceiling, alt: "Ενδεικτική εικόνα οροφής" },
      { src: img.interior, alt: "Ενδεικτική εικόνα ανακαίνισης" },
    ],
    seoTitle: "Γυψοσανίδες & Ψευδοροφές | The Compass Estates",
    seoDescription:
      "Γυψοσανίδες, χωρίσματα και ψευδοροφές για ανακαινίσεις εσωτερικών χώρων. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "dapeda-ependiseis",
    title: "Επενδύσεις δαπέδων & τοίχων",
    shortTitle: "Δάπεδα & Επενδύσεις",
    href: "/ypiresies/dapeda-ependiseis",
    summary:
      "Ανανέωση δαπέδων και επιφανειών τοίχων στο πλαίσιο ανακαίνισης.",
    description:
      "Αναλαμβάνουμε επενδύσεις δαπέδων και τοίχων όταν ο χώρος χρειάζεται ανανέωση. Η επιλογή υλικών και η έκταση των εργασιών προσαρμόζονται στις ανάγκες κάθε περίπτωσης.",
    applications: [
      "Ανακαινίσεις κατοικιών",
      "Ανανέωση επιφανειών",
      "Επαγγελματικοί χώροι",
    ],
    faqs: [
      {
        question: "Πρέπει να αλλάξουν όλα τα δάπεδα;",
        answer:
          "Όχι απαραίτητα. Εξετάζουμε τι χρειάζεται πραγματικά ο χώρος και προτείνουμε ανάλογα.",
      },
      {
        question: "Κάνετε και χώρους υγιεινής;",
        answer:
          "Ναι, όπου η ανακαίνιση το απαιτεί. Το εύρος καθορίζεται μετά από συζήτηση και αξιολόγηση.",
      },
      commonFaqs.quote,
    ],
    image: img.flooring,
    imageAlt: "Ενδεικτική εικόνα επενδύσεων",
    gallery: [
      { src: img.flooring, alt: "Ενδεικτική εικόνα δαπέδου" },
      { src: img.interior, alt: "Ενδεικτική εικόνα εσωτερικού" },
      { src: img.bathroom, alt: "Ενδεικτική εικόνα χώρου υγιεινής" },
    ],
    seoTitle: "Επενδύσεις Δαπέδων & Τοίχων | The Compass Estates",
    seoDescription:
      "Επενδύσεις δαπέδων και τοίχων σε ανακαινίσεις. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "chromatismoi",
    title: "Ελαιοχρωματισμοί",
    shortTitle: "Χρωματισμοί",
    href: "/ypiresies/chromatismoi",
    summary:
      "Εσωτερικοί και εξωτερικοί χρωματισμοί για ανανέωση χώρων και όψεων.",
    description:
      "Οι χρωματισμοί συχνά ολοκληρώνουν μια ανακαίνιση. Αναλαμβάνουμε εσωτερικές και εξωτερικές εργασίες με προσοχή στην προετοιμασία των επιφανειών και στο τελικό αποτέλεσμα.",
    applications: [
      "Ανανέωση εσωτερικών χώρων",
      "Χρωματισμοί όψεων",
      "Συμπληρωματικές εργασίες ανακαίνισης",
    ],
    process: [
      "Προετοιμασία επιφανειών",
      "Εφαρμογή χρωμάτων",
      "Τελικός έλεγχος",
    ],
    faqs: [
      {
        question: "Χρειάζεται πάντα στόκος και αστάρι;",
        answer:
          "Εξαρτάται από την κατάσταση των επιφανειών. Το αξιολογούμε πριν ξεκινήσουμε.",
      },
      {
        question: "Γίνονται και εξωτερικοί χρωματισμοί;",
        answer:
          "Ναι, όπου απαιτείται, συχνά σε συνδυασμό με άλλες εργασίες όψης.",
      },
      commonFaqs.duration,
    ],
    image: img.painting,
    imageAlt: "Ενδεικτική εικόνα χρωματισμού",
    gallery: [
      { src: img.painting, alt: "Ενδεικτική εικόνα βαψίματος" },
      { src: img.interior, alt: "Ενδεικτική εικόνα εσωτερικού χώρου" },
      { src: img.facade, alt: "Ενδεικτική εικόνα όψης" },
    ],
    seoTitle: "Ελαιοχρωματισμοί | The Compass Estates",
    seoDescription:
      "Εσωτερικοί και εξωτερικοί χρωματισμοί για ανακαινίσεις. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "eidikes-kataskeves",
    title: "Εξειδικευμένες κατασκευαστικές εργασίες",
    shortTitle: "Ειδικές Κατασκευές",
    href: "/ypiresies#eidikes-kataskeves",
    summary:
      "Επιπλέον εργασίες που χρειάζονται συχνά σε μια ανακαίνιση, ανάλογα με το έργο.",
    description:
      "Πέρα από τις βασικές κατηγορίες, αναλαμβάνουμε και άλλες κατασκευαστικές εργασίες όταν το απαιτεί η ανακαίνιση. Το περιεχόμενο καθορίζεται ανά περίπτωση.",
    applications: [
      "Συμπληρωματικές εργασίες ανακαίνισης",
      "Ειδικές παρεμβάσεις χώρου",
      "Προσαρμοσμένες λύσεις",
    ],
    faqs: [
      commonFaqs.combine,
      commonFaqs.quote,
    ],
    image: img.specialized,
    imageAlt: "Ενδεικτική εικόνα κατασκευαστικών εργασιών",
    seoTitle: "Εξειδικευμένες Κατασκευές | The Compass Estates",
    seoDescription:
      "Εξειδικευμένες εργασίες στο πλαίσιο ανακαινίσεων. Επικοινωνήστε για προσφορά.",
    showOnHome: true,
    categoryGroup: "specialized",
  },
  {
    slug: "ikriomata",
    title: "Ικριώματα",
    shortTitle: "Ικριώματα",
    href: "/ypiresies/skyrodema-ikriomata#ikriomata",
    summary:
      "Υποστήριξη εργασιών ύψους όταν η ανακαίνιση ή οι εργασίες όψης το απαιτούν.",
    description:
      "Όταν χρειάζεται πρόσβαση σε ύψος, αναλαμβάνουμε την οργάνωση ικριωμάτων ώστε οι εργασίες να προχωρούν με ασφάλεια και τάξη.",
    applications: [
      "Εργασίες όψεων",
      "Υποστήριξη ανακαινίσεων",
      "Εργασίες σε ύψος",
    ],
    faqs: [
      {
        question: "Χρειάζονται πάντα ικριώματα;",
        answer:
          "Όχι. Το αποφασίζουμε ανάλογα με το είδος και το ύψος των εργασιών.",
      },
      commonFaqs.quote,
    ],
    image: img.scaffolding,
    imageAlt: "Ενδεικτική εικόνα ικριωμάτων",
    seoTitle: "Ικριώματα | The Compass Estates",
    seoDescription:
      "Ικριώματα για εργασίες ανακαίνισης και όψεων. Ζητήστε προσφορά.",
    showOnHome: true,
    categoryGroup: "concrete-scaffolding",
  },
  {
    slug: "skyrodemata",
    title: "Σκυροδέματα",
    shortTitle: "Σκυροδέματα",
    href: "/ypiresies/skyrodema-ikriomata#skyrodemata",
    summary:
      "Εργασίες σκυροδέματος όταν απαιτούνται σε παρεμβάσεις ανακαίνισης ή συμπληρωματικές κατασκευές.",
    description:
      "Αναλαμβάνουμε εργασίες σκυροδέματος όπου χρειάζεται, ως μέρος ευρύτερης παρέμβασης. Κάθε περίπτωση αξιολογείται ξεχωριστά.",
    applications: [
      "Συμπληρωματικές εργασίες έργου",
      "Παρεμβάσεις σε υφιστάμενους χώρους",
      "Κατασκευαστικές ανάγκες ανακαίνισης",
    ],
    faqs: [
      {
        question: "Πότε χρειάζονται εργασίες σκυροδέματος;",
        answer:
          "Όταν το έργο το απαιτεί. Δεν αποτελούν πάντα μέρος κάθε ανακαίνισης.",
      },
      commonFaqs.quote,
    ],
    image: img.concrete,
    imageAlt: "Ενδεικτική εικόνα κατασκευής",
    seoTitle: "Σκυροδέματα | The Compass Estates",
    seoDescription:
      "Εργασίες σκυροδέματος όπου απαιτούνται σε ανακαινίσεις. Ζητήστε προσφορά.",
    showOnHome: true,
    categoryGroup: "concrete-scaffolding",
  },
  {
    slug: "ydravlikes-egkatastaseis",
    title: "Υδραυλικές εγκαταστάσεις",
    shortTitle: "Υδραυλικά",
    href: "/ypiresies/ydravlikes-egkatastaseis",
    summary:
      "Υδραυλικές εργασίες ύδρευσης και αποχέτευσης, συχνά στο πλαίσιο ανακαίνισης.",
    description:
      "Στις ανακαινίσεις αναλαμβάνουμε και υδραυλικές εργασίες όπου χρειάζεται, από απλές παρεμβάσεις έως πιο ολοκληρωμένες αλλαγές δικτύων, ανάλογα με τις ανάγκες του χώρου.",
    applications: [
      "Ανακαινίσεις χώρων υγιεινής",
      "Παρεμβάσεις ύδρευσης και αποχέτευσης",
      "Συμπληρωματικές εργασίες ανακαίνισης",
    ],
    faqs: [
      {
        question: "Αλλάζετε ολόκληρο το δίκτυο;",
        answer:
          "Μόνο αν χρειάζεται. Συχνά αρκεί στοχευμένη παρέμβαση. Το αποφασίζουμε μετά την αξιολόγηση.",
      },
      {
        question: "Συνδυάζονται με άλλες εργασίες ανακαίνισης;",
        answer:
          "Ναι. Τα υδραυλικά συχνά εντάσσονται σε ευρύτερη ανακαίνιση χώρου.",
      },
      commonFaqs.quote,
    ],
    image: img.plumbing,
    imageAlt: "Ενδεικτική εικόνα υδραυλικών εργασιών",
    gallery: [
      { src: img.plumbing, alt: "Ενδεικτική εικόνα εγκαταστάσεων" },
      { src: img.bathroom, alt: "Ενδεικτική εικόνα χώρου υγιεινής" },
      { src: img.specialized, alt: "Ενδεικτική εικόνα εργασιών" },
    ],
    seoTitle: "Υδραυλικές Εγκαταστάσεις | The Compass Estates",
    seoDescription:
      "Υδραυλικές εργασίες στο πλαίσιο ανακαινίσεων. Ζητήστε προσφορά.",
    showOnHome: true,
  },
  {
    slug: "eidikes-ypiresies",
    title: "Άλλες εξειδικευμένες κατασκευαστικές υπηρεσίες",
    shortTitle: "Ειδικές Υπηρεσίες",
    href: "/ypiresies#eidikes-ypiresies",
    summary:
      "Επιπλέον εργασίες που μπορεί να προκύψουν κατά την ανακαίνιση.",
    description:
      "Κάθε ανακαίνιση έχει τις ιδιαιτερότητές της. Όπου χρειάζονται πρόσθετες κατασκευαστικές εργασίες, τις εξετάζουμε και τις εντάσσουμε στο σύνολο του έργου.",
    applications: [
      "Συμπληρωματικές εργασίες",
      "Συνδυασμένες παρεμβάσεις",
      "Προσαρμογή στις ανάγκες του χώρου",
    ],
    faqs: [commonFaqs.combine, commonFaqs.quote],
    image: img.facade,
    imageAlt: "Ενδεικτική εικόνα κατασκευαστικών υπηρεσιών",
    seoTitle: "Εξειδικευμένες Υπηρεσίες | The Compass Estates",
    seoDescription:
      "Επιπλέον κατασκευαστικές εργασίες για ανακαινίσεις. Επικοινωνήστε μαζί μας.",
    showOnHome: false,
    categoryGroup: "specialized",
  },
];

export const homeServices = services.filter((s) => s.showOnHome);

export const serviceSelectOptions = services.map((s) => ({
  value: s.slug,
  label: s.title,
}));

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServiceByHref(href: string) {
  return services.find((s) => s.href === href || s.href.startsWith(href));
}
