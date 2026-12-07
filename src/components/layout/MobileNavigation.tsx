"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Button } from "@/components/ui/button";
import { formatPhoneHref, cn } from "@/lib/utils";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] lg:hidden transition-opacity duration-300",
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        aria-label="Κλείσιμο μενού"
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-ink text-white shadow-2xl transition-transform duration-300 ease-premium pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Μενού
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-btn p-2 transition hover:bg-white/10"
            aria-label="Κλείσιμο"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-btn px-3 py-3.5 text-base font-medium transition",
                    pathname === link.href ||
                      (link.href !== "/" && pathname.startsWith(link.href))
                      ? "bg-white/10 text-brand"
                      : "text-white hover:bg-white/5",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <p className="px-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Υπηρεσίες
            </p>
            <ul className="mt-3 space-y-1">
              {homeServices.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    onClick={onClose}
                    className="block rounded-btn px-3 py-2.5 text-sm text-white/85 transition hover:bg-white/5 hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="space-y-3 border-t border-white/10 p-5">
          <Button asChild className="w-full" variant="outline">
            <a href={formatPhoneHref(company.phone)}>
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </Button>
          <Button asChild className="w-full">
            <Link href="/epikoinonia" onClick={onClose}>
              Ζητήστε Προσφορά
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
