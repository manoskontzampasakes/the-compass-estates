/** Contact form select options — kept separate from service page slugs. */
export const projectTypeOptions = [
  { value: "kataskevi-katoikion", label: "Κατασκευή κατοικίας" },
  { value: "kataskevi-ktirion", label: "Κατασκευή κτιρίου" },
  { value: "anakainiseis", label: "Ανακαίνιση" },
  { value: "anaptyxi-akiniton", label: "Αναβάθμιση ακινήτου" },
  { value: "diacheirisi-akiniton", label: "Διαχείριση / μίσθωση ακινήτου" },
  { value: "epaggelmatikos", label: "Επαγγελματικός χώρος" },
  { value: "idioktitis", label: "Έχω ακίνητο και θέλω να το συζητήσουμε" },
  { value: "anazitisi", label: "Αναζητώ ακίνητο" },
  { value: "synergasia", label: "Παρουσίαση κατασκευαστικού έργου" },
  { value: "allo", label: "Άλλο" },
] as const;

export const projectStageOptions = [
  { value: "idea", label: "Είναι ακόμη ιδέα" },
  { value: "property", label: "Διαθέτω ήδη ακίνητο" },
  { value: "plans", label: "Υπάρχουν σχέδια" },
  { value: "started", label: "Έχει ξεκινήσει η διαδικασία" },
  { value: "ongoing", label: "Το έργο βρίσκεται σε εξέλιξη" },
  { value: "unsure", label: "Δεν είμαι σίγουρος/η" },
] as const;

export const budgetOptions = [
  { value: "", label: "Δεν έχει καθοριστεί" },
  { value: "under-30", label: "Έως 30.000 €" },
  { value: "30-70", label: "30.000 € – 70.000 €" },
  { value: "70-150", label: "70.000 € – 150.000 €" },
  { value: "150-300", label: "150.000 € – 300.000 €" },
  { value: "300-plus", label: "300.000 €+" },
  { value: "discuss", label: "Προτιμώ να το συζητήσουμε" },
] as const;

export type ProjectTypeValue = (typeof projectTypeOptions)[number]["value"];
