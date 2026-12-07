"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "./MobileNavigation";
import { cn, formatPhoneHref } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const solid = !isHome || scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-400 ease-premium",
          solid
            ? "bg-charcoal/95 shadow-nav backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-site items-center justify-between gap-3 px-5 pt-[env(safe-area-inset-top)] sm:h-[80px] sm:gap-4 sm:px-6 lg:px-8">
          <Logo light size="sm" className="sm:hidden" />
          <Logo light size="lg" className="hidden sm:inline-flex" />

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Κύρια πλοήγηση"
          >
            {navLinks.map((link) => {
              if ("hasDropdown" in link && link.hasDropdown) {
                const active = pathname.startsWith("/ypiresies");
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-btn px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors",
                        active
                          ? "text-brand"
                          : "text-white/90 hover:text-white",
                      )}
                      aria-expanded={servicesOpen}
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          servicesOpen && "rotate-180",
                        )}
                      />
                    </Link>
                    <div
                      className={cn(
                        "absolute left-0 top-full pt-3 transition-all duration-300",
                        servicesOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-1 opacity-0",
                      )}
                    >
                      <div className="w-[300px] rounded-card border border-white/10 bg-charcoal p-2 shadow-card">
                        {homeServices.slice(0, 8).map((service) => (
                          <Link
                            key={service.slug}
                            href={service.href}
                            className="block rounded-btn px-3 py-2.5 text-sm text-white/90 transition-colors hover:bg-white/5 hover:text-white"
                          >
                            {service.shortTitle}
                          </Link>
                        ))}
                        <Link
                          href="/ypiresies"
                          className="mt-1 block rounded-btn px-3 py-2.5 text-sm font-semibold text-brand hover:bg-brand/10"
                        >
                          Όλες οι υπηρεσίες →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-btn px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors",
                    active ? "text-brand" : "text-white/90 hover:text-white",
                  )}
                >
                  {link.label}
                  {active ? (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <a href={formatPhoneHref(company.phone)}>
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </Button>
            <a
              href={formatPhoneHref(company.phone)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-btn bg-brand text-white sm:hidden"
              aria-label={`Κλήση ${company.phone}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-btn border border-white/25 text-white transition hover:border-brand hover:text-brand lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Άνοιγμα μενού"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
