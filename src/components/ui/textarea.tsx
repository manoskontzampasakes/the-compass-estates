import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[140px] w-full border border-charcoal/15 bg-paper px-4 py-3 text-sm text-charcoal placeholder:text-[#5E5A54] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze/60 focus-visible:border-bronze disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";
