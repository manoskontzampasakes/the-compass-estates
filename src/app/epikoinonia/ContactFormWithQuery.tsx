"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { LoadingState } from "@/components/shared/LoadingState";
import {
  budgetOptions,
  projectStageOptions,
  projectTypeOptions,
} from "@/data/contactOptions";

function FormInner() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") ?? "";
  const service = projectTypeOptions.some((option) => option.value === requested)
    ? requested
    : undefined;
  const location = searchParams.get("location")?.trim() || undefined;
  const description = searchParams.get("description")?.trim() || undefined;
  const stageRaw = searchParams.get("stage") ?? "";
  const stage = projectStageOptions.some((option) => option.value === stageRaw)
    ? stageRaw
    : undefined;
  const budgetRaw = searchParams.get("budget") ?? "";
  const budget = budgetOptions.some((option) => option.value === budgetRaw)
    ? budgetRaw
    : undefined;

  const sent = searchParams.get("apostoli");

  return (
    <>
    {sent ? (
      <p
        role="status"
        className={`mb-6 border-l-2 px-4 py-3 text-sm ${sent === "ok" ? "border-gold bg-gold/10 text-mist" : "border-red-400 bg-red-400/10 text-mist"}`}
      >
        {sent === "ok"
          ? "Το αίτημά σας καταχωρήθηκε. Σας ευχαριστούμε, θα επικοινωνήσουμε μαζί σας."
          : "Δεν ήταν δυνατή η αποστολή. Ελέγξτε τα πεδία και δοκιμάστε ξανά."}
      </p>
    ) : null}
    <QuoteRequestForm
      defaultService={service}
      defaultLocation={location}
      defaultDescription={description}
      defaultStage={stage}
      defaultBudget={budget}
      compact
    />
    </>
  );
}

export function ContactFormWithQuery() {
  return (
    <Suspense fallback={<LoadingState label="Φόρτωση..." />}>
      <FormInner />
    </Suspense>
  );
}
