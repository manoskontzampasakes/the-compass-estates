import { z } from "zod";
import { projectTypeOptions } from "@/data/contactOptions";

const serviceValues = projectTypeOptions.map((s) => s.value) as [
  string,
  ...string[],
];

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];

export const quoteSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Συμπληρώστε το ονοματεπώνυμό σας.")
    .max(120, "Το ονοματεπώνυμο είναι πολύ μεγάλο."),
  phone: z
    .string()
    .trim()
    .min(8, "Συμπληρώστε ένα τηλέφωνο επικοινωνίας.")
    .max(30, "Το τηλέφωνο είναι πολύ μεγάλο.")
    .regex(/^[\d\s+().-]{8,30}$/, "Μη έγκυρος αριθμός τηλεφώνου."),
  email: z
    .string()
    .trim()
    .email("Εισαγάγετε ένα έγκυρο email.")
    .max(160, "Το email είναι πολύ μεγάλο."),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Συμπληρώστε την περιοχή του ακινήτου.")
    .max(160, "Η περιοχή είναι πολύ μεγάλη."),
  serviceCategory: z.enum(serviceValues, {
    message: "Επιλέξτε τον τύπο του έργου.",
  }),
  projectStage: z
    .string()
    .trim()
    .max(80)
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(10, "Περιγράψτε το έργο σας.")
    .max(4000, "Η περιγραφή είναι πολύ μεγάλη."),
  budget: z
    .string()
    .trim()
    .max(80, "Ο προϋπολογισμός είναι πολύ μεγάλος.")
    .optional()
    .or(z.literal("")),
  privacyConsent: z.literal(true, {
    message: "Αποδεχτείτε την Πολιτική Απορρήτου για να συνεχίσετε.",
  }),
  website: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export type AttachmentMeta = {
  name: string;
  type: string;
  size: number;
};

export function validateAttachments(files: File[]): {
  ok: true;
  attachments: AttachmentMeta[];
} | {
  ok: false;
  error: string;
} {
  if (files.length > 5) {
    return { ok: false, error: "Μέχρι 5 αρχεία επιτρέπονται." };
  }

  const attachments: AttachmentMeta[] = [];
  for (const file of files) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return {
        ok: false,
        error: "Επιτρέπονται μόνο JPG, PNG, WEBP ή PDF.",
      };
    }
    if (file.size > MAX_FILE_BYTES) {
      return {
        ok: false,
        error: "Κάθε αρχείο πρέπει να είναι έως 5MB.",
      };
    }
    const safeName = file.name
      .replace(/[^\w.\-()\sΑ-Ωα-ωάέήίόύώΆΈΉΊΌΎΏ]/gi, "_")
      .slice(0, 120);
    attachments.push({
      name: safeName || "attachment",
      type: file.type,
      size: file.size,
    });
  }
  return { ok: true, attachments };
}

export function sanitizeText(value: string) {
  return value.replace(/[<>]/g, "").trim();
}
