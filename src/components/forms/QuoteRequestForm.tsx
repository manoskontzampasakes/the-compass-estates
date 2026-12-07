"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { serviceSelectOptions } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";

export function QuoteRequestForm({
  defaultService,
  className,
  compact = false,
}: {
  defaultService?: string;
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
        setError(data.error ?? "Παρουσιάστηκε σφάλμα. Δοκιμάστε ξανά.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setReference(data.reference ?? null);
      setState("success");
      form.reset();
    } catch {
      setState("error");
      setError("Αδυναμία σύνδεσης. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.");
    }
  }

  if (state === "success") {
    return (
      <div
        className={cn(
          "rounded-btn border border-brand/40 bg-surface p-8 text-center",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h3 className="mt-4 text-xl font-bold text-charcoal">
          Το αίτημά σας καταχωρήθηκε
        </h3>
        <p className="mt-2 text-muted">
          Αριθμός αναφοράς:{" "}
          <span className="font-semibold text-charcoal">{reference}</span>
        </p>
        <p className="mt-3 text-sm text-muted">
          Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.
        </p>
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
        "relative rounded-card border border-charcoal/10 bg-white p-5 sm:p-8 shadow-soft",
        compact && "border-0 p-0 shadow-none",
        className,
      )}
      noValidate
    >
      {!compact ? (
        <div className="mb-6">
          <h3 className="text-xl font-bold text-charcoal">Ζήτηση Προσφοράς</h3>
          <p className="mt-1 text-sm text-muted">
            Συμπληρώστε τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας.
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
            aria-invalid={!!fieldErrors.email}
          />
        </Field>
        <Field
          id="projectLocation"
          label="Περιοχή *"
          error={fieldErrors.projectLocation}
        >
          <Input
            id="projectLocation"
            name="projectLocation"
            required
            aria-invalid={!!fieldErrors.projectLocation}
          />
        </Field>
        <Field
          id="serviceCategory"
          label="Είδος εργασίας *"
          error={fieldErrors.serviceCategory}
          className="sm:col-span-2"
        >
          <select
            id="serviceCategory"
            name="serviceCategory"
            required
            defaultValue={defaultService ?? ""}
            className="flex h-12 w-full rounded-md border border-charcoal/15 bg-white px-4 text-sm text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
            aria-invalid={!!fieldErrors.serviceCategory}
          >
            <option value="" disabled>
              Επιλέξτε υπηρεσία
            </option>
            {serviceSelectOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="description"
          label="Περιγραφή εργασιών *"
          error={fieldErrors.description}
          className="sm:col-span-2"
        >
          <Textarea
            id="description"
            name="description"
            required
            placeholder="Περιγράψτε συνοπτικά την ανακαίνιση ή τις εργασίες που σας ενδιαφέρουν..."
            aria-invalid={!!fieldErrors.description}
          />
        </Field>
        <Field
          id="budget"
          label="Εκτιμώμενος προϋπολογισμός (προαιρετικό)"
          error={fieldErrors.budget}
        >
          <Input id="budget" name="budget" placeholder="π.χ. έως 10.000€" />
        </Field>
        <Field
          id="attachments"
          label="Αρχεία / φωτογραφίες (προαιρετικό)"
          error={fieldErrors.attachments}
        >
          <Input
            id="attachments"
            name="attachments"
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            multiple
            className="pt-2.5 file:mr-3 file:rounded file:border-0 file:bg-surface file:px-3 file:py-1 file:text-xs file:font-semibold"
          />
          <p className="mt-1 text-xs text-muted">
            Έως 5 αρχεία · JPG, PNG, WEBP ή PDF · μέγ. 5MB το καθένα
          </p>
        </Field>
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] opacity-0" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-charcoal">
        <input
          type="checkbox"
          name="privacyConsent"
          value="true"
          required
          className="mt-1 h-4 w-4 rounded border-charcoal/30 text-brand focus:ring-brand"
        />
        <span>
          Συμφωνώ με την επεξεργασία των προσωπικών μου δεδομένων για την
          εξυπηρέτηση του αιτήματος προσφοράς. *
        </span>
      </label>
      {fieldErrors.privacyConsent ? (
        <p className="mt-1 text-sm text-red-600">{fieldErrors.privacyConsent}</p>
      ) : null}

      {state === "error" && error ? (
        <div
          className="mt-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto" disabled={state === "loading"}>
        {state === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Αποστολή...
          </>
        ) : (
          "Αποστολή Αιτήματος"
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
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}

/** Alias used by contact page */
export const ContactForm = QuoteRequestForm;
