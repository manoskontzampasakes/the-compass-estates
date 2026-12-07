"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { LoadingState } from "@/components/shared/LoadingState";

function FormInner() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? undefined;
  return <QuoteRequestForm defaultService={service} compact />;
}

export function ContactFormWithQuery() {
  return (
    <Suspense fallback={<LoadingState label="Φόρτωση φόρμας..." />}>
      <FormInner />
    </Suspense>
  );
}
