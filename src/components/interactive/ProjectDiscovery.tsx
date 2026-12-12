"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  budgetOptions,
  projectStageOptions,
  projectTypeOptions,
} from "@/data/contactOptions";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

type Choice = { value: string; label: string };

const propertyStates: Choice[] = [
  { value: "yes", label: "Ναι, υπάρχει ακίνητο" },
  { value: "looking", label: "Αναζητούμε ακίνητο" },
  { value: "no", label: "Όχι ακόμη" },
];

const steps = [
  {
    key: "type",
    title: "Τι είδους έργο έχετε στο μυαλό σας;",
    options: projectTypeOptions as unknown as Choice[],
  },
  {
    key: "stage",
    title: "Σε ποιο στάδιο βρίσκεται το έργο;",
    options: projectStageOptions as unknown as Choice[],
  },
  {
    key: "property",
    title: "Υπάρχει ήδη ακίνητο;",
    options: propertyStates,
  },
  {
    key: "budget",
    title: "Υπάρχει ενδεικτικός προϋπολογισμός; (προαιρετικό)",
    options: budgetOptions as unknown as Choice[],
    optional: true,
  },
] as const;

type Answers = {
  type?: string;
  stage?: string;
  property?: string;
  budget?: string;
  area: string;
  notes: string;
};

function labelFor(options: readonly Choice[], value?: string) {
  return options.find((option) => option.value === value)?.label ?? "";
}

export function ProjectDiscovery() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ area: "", notes: "" });

  const current = steps[step];
  const progress = ((step + 1) / (steps.length + 1)) * 100;
  const selected =
    current.key === "type"
      ? answers.type
      : current.key === "stage"
        ? answers.stage
        : current.key === "property"
          ? answers.property
          : answers.budget;

  const summary = useMemo(() => {
    const type = labelFor(projectTypeOptions, answers.type);
    const stage = labelFor(projectStageOptions, answers.stage);
    const property = labelFor(propertyStates, answers.property);
    const budget = labelFor(budgetOptions, answers.budget);
    return [
      type && `Τύπος έργου: ${type}`,
      stage && `Στάδιο: ${stage}`,
      property && `Ακίνητο: ${property}`,
      answers.area.trim() && `Περιοχή: ${answers.area.trim()}`,
      budget && `Προϋπολογισμός: ${budget}`,
      answers.notes.trim() && `Περιγραφή: ${answers.notes.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [answers]);

  function select(value: string) {
    const key = current.key;
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function goNext() {
    if (step < steps.length - 1) {
      setStep((value) => value + 1);
      return;
    }
    setStep(steps.length);
  }

  function goBack() {
    setStep((value) => Math.max(0, value - 1));
  }

  function finish() {
    const params = new URLSearchParams();
    if (answers.type) params.set("service", answers.type);
    if (answers.stage) params.set("stage", answers.stage);
    if (answers.area.trim()) params.set("location", answers.area.trim());
    if (answers.budget) params.set("budget", answers.budget);
    if (summary) params.set("description", summary);
    router.push(`/epikoinonia?${params.toString()}`);
  }

  const canContinue =
    step < steps.length
      ? "optional" in current && current.optional
        ? true
        : Boolean(selected)
      : answers.area.trim().length >= 2;

  return (
    <section id="anakalypsi" className="scroll-mt-24 bg-charcoal text-ivory section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
            Ας βρούμε την κατεύθυνση
          </p>
          <h2 className="display mt-4 text-[clamp(2.2rem,4vw,3.8rem)]">
            Έχετε ένα ακίνητο ή μια ιδέα;
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ivory/75">
            Δεν χρειάζεται να έχετε όλες τις απαντήσεις από την αρχή. Αρκεί να
            γνωρίζετε τι θα θέλατε να αλλάξει, να δημιουργηθεί ή να αξιοποιηθεί.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ivory/75">
            Πείτε μας λίγα λόγια για το έργο σας και ας ξεκινήσουμε από εκεί.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="border border-ivory/15 bg-charcoal/40 p-5 sm:p-8">
            <div
              className="h-px w-full bg-ivory/15"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              aria-label="Πρόοδος"
            >
              <div
                className="h-px origin-left bg-bronze transition-transform duration-500 ease-premium"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-ivory/55">
              Βήμα {Math.min(step + 1, steps.length + 1)} από {steps.length + 1}
            </p>

            {step < steps.length ? (
              <>
                <h3 className="mt-6 font-serif text-2xl tracking-[-0.03em] sm:text-3xl">
                  {current.title}
                </h3>
                <div
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label={current.title}
                >
                  {current.options.map((option) => {
                    const isActive = selected === option.value;
                    return (
                      <button
                        key={option.value || "empty"}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => select(option.value)}
                        className={cn(
                          "min-h-14 border px-4 py-3 text-left text-sm transition-colors duration-300",
                          isActive
                            ? "border-bronze bg-bronze/15 text-ivory"
                            : "border-ivory/20 text-ivory/85 hover:border-ivory/45",
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <h3 className="mt-6 font-serif text-2xl tracking-[-0.03em] sm:text-3xl">
                  Περιγράψτε το έργο σας
                </h3>
                <label
                  className="mt-6 block text-sm text-ivory/70"
                  htmlFor="discovery-area"
                >
                  Περιοχή ακινήτου
                </label>
                <input
                  id="discovery-area"
                  value={answers.area}
                  onChange={(event) =>
                    setAnswers((prev) => ({ ...prev, area: event.target.value }))
                  }
                  className="mt-2 h-12 w-full border border-ivory/20 bg-transparent px-4 text-sm text-ivory placeholder:text-ivory/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/50"
                  placeholder="Πόλη ή περιοχή"
                  autoComplete="address-level2"
                />
                <label
                  className="mt-5 block text-sm text-ivory/70"
                  htmlFor="discovery-notes"
                >
                  Σύντομη περιγραφή (προαιρετικό)
                </label>
                <textarea
                  id="discovery-notes"
                  value={answers.notes}
                  onChange={(event) =>
                    setAnswers((prev) => ({ ...prev, notes: event.target.value }))
                  }
                  rows={4}
                  className="mt-2 w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/50"
                  placeholder="Περιγράψτε μας την ιδέα σας, τις ανάγκες σας και ό,τι θεωρείτε σημαντικό να γνωρίζουμε..."
                />
                <div className="mt-6 border border-ivory/15 bg-ivory/[0.03] p-4 text-sm leading-relaxed text-ivory/80 whitespace-pre-line">
                  {summary || "Οι απαντήσεις σας θα εμφανιστούν εδώ."}
                </div>
              </>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex h-11 items-center gap-2 border border-ivory/25 px-4 text-sm text-ivory transition-colors enabled:hover:border-ivory/50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
                Προηγούμενο
              </button>
              {step < steps.length ? (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canContinue}
                  className="inline-flex h-11 items-center gap-2 bg-bronze px-5 text-sm font-medium text-charcoal transition-colors enabled:hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Επόμενο
                  <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finish}
                  disabled={!canContinue}
                  className="inline-flex h-11 items-center gap-2 bg-bronze px-5 text-sm font-medium text-charcoal transition-colors enabled:hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Περιγράψτε το έργο σας
                  <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
