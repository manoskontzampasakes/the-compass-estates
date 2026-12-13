"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import {
  budgetOptions,
  projectStageOptions,
  projectTypeOptions,
} from "@/data/contactOptions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

export function QuoteRequestForm({
  defaultService,
  defaultLocation,
  defaultDescription,
  defaultStage,
  defaultBudget,
  className,
  compact = false,
}: {
  defaultService?: string;
  defaultLocation?: string;
  defaultDescription?: string;
  defaultStage?: string;
  defaultBudget?: string;
  className?: string;
  compact?: boolean;
}) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setError(null);
    setFieldErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reference?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        setState("error");
        setError(
          data.error ??
            "Παρουσιάστηκε ένα πρόβλημα κατά την αποστολή του αιτήματός σας. Ελέγξτε τα στοιχεία σας και δοκιμάστε ξανά.",
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setReference(data.reference ?? null);
      setState("success");
      form.reset();
    } catch {
      setState("error");
      setError(
        "Παρουσιάστηκε ένα πρόβλημα κατά την αποστολή του αιτήματός σας. Ελέγξτε τα στοιχεία σας και δοκιμάστε ξανά.",
      );
    }
  }

  if (state === "success") {
    return (
      <div
        className={cn(
          "border border-gold/40 bg-night-850/70 p-8 text-center",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-gold" strokeWidth={1.25} />
        <h3 className="mt-4 font-serif text-3xl text-mist">
          Το αίτημά σας καταχωρήθηκε.
        </h3>
        <p className="mt-3 text-sm text-mist/70">
          Σας ευχαριστούμε για την επικοινωνία. Το μήνυμά σας παραλήφθηκε και θα
          εξετάσουμε τις πληροφορίες που μας στείλατε.
        </p>
        {reference ? (
          <p className="mt-3 text-sm text-mist/70">
            Αριθμός αναφοράς:{" "}
            <span className="font-semibold text-mist">{reference}</span>
          </p>
        ) : null}
        <Button
          type="button"
          className="mt-6"
          onClick={() => {
            setState("idle");
            setReference(null);
          }}
        >
          Νέο αίτημα
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "relative border border-white/10 bg-night-900/60 p-5 sm:p-8",
        compact && "border-0 p-0 shadow-none",
        className,
      )}
      noValidate
    >
      {!compact ? (
        <div className="mb-6">
          <h3 className="font-serif text-3xl tracking-[-0.03em] text-mist">
            Περιγράψτε μας το έργο σας.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mist/70">
            Συμπληρώστε τα παρακάτω στοιχεία και δώστε μας μια πρώτη εικόνα για
            αυτό που θέλετε να δημιουργήσετε.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="customerName"
          label="Ονοματεπώνυμο *"
          error={fieldErrors.customerName}
        >
          <Input
            id="customerName"
            name="customerName"
            autoComplete="name"
            required
            placeholder="Το ονοματεπώνυμό σας"
            aria-invalid={!!fieldErrors.customerName}
          />
        </Field>
        <Field id="phone" label="Τηλέφωνο *" error={fieldErrors.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="Το τηλέφωνό σας"
            aria-invalid={!!fieldErrors.phone}
          />
        </Field>
        <Field id="email" label="Email *" error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Το email σας"
            aria-invalid={!!fieldErrors.email}
          />
        </Field>
        <Field
          id="projectLocation"
          label="Περιοχή ακινήτου *"
          error={fieldErrors.projectLocation}
        >
          <Input
            id="projectLocation"
            name="projectLocation"
            required
            key={defaultLocation ?? "location"}
            defaultValue={defaultLocation ?? ""}
            placeholder="Πόλη ή περιοχή"
            aria-invalid={!!fieldErrors.projectLocation}
          />
        </Field>
        <Field
          id="serviceCategory"
          label="Τύπος έργου *"
          error={fieldErrors.serviceCategory}
        >
          <select
            id="serviceCategory"
            name="serviceCategory"
            required
            key={defaultService ?? "none"}
            defaultValue={defaultService ?? ""}
            className="flex h-12 w-full border border-white/15 bg-night-900/60 px-4 text-base text-mist [color-scheme:dark] sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            aria-invalid={!!fieldErrors.serviceCategory}
          >
            <option value="" disabled>
              Επιλέξτε μια επιλογή
            </option>
            {projectTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="projectStage"
          label="Σε ποιο στάδιο βρίσκεται το έργο;"
          error={fieldErrors.projectStage}
        >
          <select
            id="projectStage"
            name="projectStage"
            key={defaultStage ?? "stage"}
            defaultValue={defaultStage ?? ""}
            className="flex h-12 w-full border border-white/15 bg-night-900/60 px-4 text-base text-mist [color-scheme:dark] sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            aria-invalid={!!fieldErrors.projectStage}
          >
            <option value="">Επιλέξτε μια επιλογή</option>
            {projectStageOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="budget"
          label="Ενδεικτικός προϋπολογισμός (προαιρετικό)"
          error={fieldErrors.budget}
          className="sm:col-span-2"
        >
          <select
            id="budget"
            name="budget"
            key={defaultBudget ?? "budget"}
            defaultValue={defaultBudget ?? ""}
            className="flex h-12 w-full border border-white/15 bg-night-900/60 px-4 text-base text-mist [color-scheme:dark] sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            aria-invalid={!!fieldErrors.budget}
          >
            {budgetOptions.map((opt) => (
              <option key={opt.value || "none"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="description"
          label="Περιγραφή έργου *"
          error={fieldErrors.description}
          className="sm:col-span-2"
        >
          <Textarea
            id="description"
            name="description"
            required
            key={defaultDescription ?? "description"}
            defaultValue={defaultDescription ?? ""}
            placeholder="Περιγράψτε μας την ιδέα σας, τις ανάγκες σας και ό,τι θεωρείτε σημαντικό να γνωρίζουμε..."
            aria-invalid={!!fieldErrors.description}
          />
        </Field>
        <Field
          id="attachments"
          label="Αρχεία (προαιρετικό)"
          error={fieldErrors.attachments}
          className="sm:col-span-2"
        >
          <Input
            id="attachments"
            name="attachments"
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            multiple
            className="h-auto py-2.5 text-sm text-mist/70 file:mr-3 file:cursor-pointer file:border-0 file:bg-gold file:px-4 file:py-2 file:text-xs file:font-semibold file:text-night-950"
          />
          <p className="mt-1 text-xs text-mist/70">
            Ανεβάστε φωτογραφίες, σχέδια ή σχετικά έγγραφα. Μπορείτε να
            επισυνάψετε υλικό που βοηθά στην κατανόηση του ακινήτου ή του έργου
            σας. Έως 5 αρχεία · JPG, PNG, WEBP ή PDF · μέγ. 5MB το καθένα.
          </p>
        </Field>
      </div>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-mist">
        <input
          type="checkbox"
          name="privacyConsent"
          value="true"
          required
          className="mt-0.5 h-5 w-5 shrink-0 border-white/30 accent-gold"
        />
        <span>
          Έχω διαβάσει και αποδέχομαι την{" "}
          <Link
            href="/politiki-aporritou"
            className="underline decoration-gold underline-offset-4"
          >
            Πολιτική Απορρήτου
          </Link>{" "}
          και συμφωνώ με την επεξεργασία των στοιχείων μου για την επικοινωνία
          σχετικά με το αίτημά μου.
        </span>
      </label>
      {fieldErrors.privacyConsent ? (
        <p className="mt-1 text-sm text-[#7A3B34]">{fieldErrors.privacyConsent}</p>
      ) : null}

      {state === "error" && error ? (
        <div
          className="mt-4 flex items-start gap-2 border border-[#7A3B34]/30 bg-[#F3E8E4] px-3 py-2 text-sm text-[#7A3B34]"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">Δεν ήταν δυνατή η αποστολή.</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        className="mt-6 w-full sm:w-auto"
        disabled={state === "loading"}
      >
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Αποστολή...
          </>
        ) : (
          "Αποστολή αιτήματος"
        )}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-[#7A3B34]">{error}</p> : null}
    </div>
  );
}

/** Alias used by contact page */
export const ContactForm = QuoteRequestForm;
