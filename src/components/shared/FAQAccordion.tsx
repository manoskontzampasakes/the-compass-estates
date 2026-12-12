"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQAccordion({
  items,
  className,
}: {
  items: { question: string; answer: string }[];
  className?: string;
}) {
  if (!items.length) return null;

  return (
    <Accordion.Root
      type="single"
      collapsible
      className={cn("divide-y divide-charcoal/10 border-y border-charcoal/10", className)}
    >
      {items.map((item, index) => (
        <Accordion.Item key={item.question} value={`item-${index}`}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-charcoal transition hover:text-bronze">
              {item.question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-bronze transition-transform duration-200 group-data-[state=open]:rotate-180"
                strokeWidth={1.25}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="pb-5 leading-relaxed text-muted">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
