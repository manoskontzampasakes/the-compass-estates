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

  return (
    <QuoteRequestForm
      defaultService={service}
      defaultLocation={location}
      defaultDescription={description}
      defaultStage={stage}
      defaultBudget={budget}
      compact
    />
  );
}

export function ContactFormWithQuery() {
  return (
    <Suspense fallback={<LoadingState label="Φόρτωση..." />}>
      <FormInner />
    </Suspense>
  );
}
