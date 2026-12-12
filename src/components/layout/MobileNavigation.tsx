"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { navLinks } from "@/data/company";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";
import { motion } from "@/lib/motion";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!open) {
      setEntered(false);
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const id = requestAnimationFrame(() => {
      setEntered(true);
      closeRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Μενού πλοήγησης"
      className={cn(
        "surface-night fixed inset-0 z-[60] flex flex-col text-mist transition-opacity duration-300 ease-premium",
        entered ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="flex h-[76px] items-center justify-between px-5 sm:px-8">
        <Logo compact />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center"
          aria-label="Κλείσιμο μενού πλοήγησης"
        >
          <X className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>
      <nav
        className="flex flex-1 flex-col justify-center overflow-y-auto px-6 pb-8 sm:px-10"
        aria-label="Κινητή πλοήγηση"
      >
        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={cn(
              "flex items-baseline gap-4 border-b border-white/[0.08] py-3.5 transition-[opacity,transform] ease-premium",
              entered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
            )}
            style={{
              transitionDuration: `${motion.duration.reveal - 200}ms`,
              transitionDelay: `${80 + index * motion.stagger.tight}ms`,
            }}
          >
            <span className="w-6 text-[11px] tracking-[0.2em] text-gold">
              0{index + 1}
            </span>
            <span className="font-display text-[1.75rem] font-light leading-none tracking-[-0.01em] sm:text-4xl">
              {link.label}
            </span>
          </Link>
        ))}
      </nav>
      <div className="px-6 pb-10 sm:px-10">
        <Link
          href="/epikoinonia"
          onClick={onClose}
          className="gold-fill inline-flex h-12 items-center gap-3 px-6 text-sm font-medium text-night-950"
        >
          Συζητήστε το έργο σας
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
