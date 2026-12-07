import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-btn text-sm font-semibold tracking-wide transition-all duration-300 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        brand:
          "bg-brand text-white hover:bg-brand-dark hover:shadow-soft active:translate-y-px",
        gold:
          "bg-brand text-white hover:bg-brand-dark hover:shadow-soft active:translate-y-px",
        outline:
          "border border-white/85 bg-transparent text-white hover:border-white hover:bg-white/10",
        dark: "bg-ink text-white hover:bg-charcoal",
        ghost: "bg-transparent text-charcoal hover:bg-surface",
        outlineDark:
          "border border-charcoal/20 bg-transparent text-charcoal hover:border-brand hover:text-brand",
        outlineBrand:
          "border border-brand bg-transparent text-brand hover:bg-brand hover:text-white",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
