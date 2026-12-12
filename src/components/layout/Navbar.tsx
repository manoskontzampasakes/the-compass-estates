"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { navLinks } from "@/data/company";
import { services } from "@/data/services";
import { Logo } from "@/components/shared/Logo";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils";

const overlayRoutes = new Set([
  "/",
  "/etaireia",
  "/ypiresies",
  "/erga",
  "/diadikasia",
]);

const exactHrefs: Set<string> = new Set(navLinks.map((link) => link.href));

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (pathname === href) return true;
  // Section parents light up only when no more specific link owns the page.
  return pathname.startsWith(`${href}/`) && !exactHrefs.has(pathname);
}

export function Navbar() {
  const pathname = usePathname();
  const overlay =
    overlayRoutes.has(pathname) ||
    pathname.startsWith("/ypiresies/") ||
    pathname.startsWith("/erga/");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activePath, setActivePath] = useState(pathname);

  if (activePath !== pathname) {
    setActivePath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !overlay || scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-mist transition-[background-color,border-color,backdrop-filter] duration-500 ease-premium",
          solid
            ? "border-b border-white/[0.07] bg-night-900/[0.94] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-night-950/70 to-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-site items-center gap-6 px-5 transition-[height] duration-500 ease-premium sm:px-8 lg:px-12",
            scrolled ? "h-[68px] sm:h-[76px]" : "h-[76px] sm:h-[96px]",
          )}
        >
          <Logo draw className="mr-auto" />

          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label="Κύρια πλοήγηση"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href, pathname);

              if ("hasDropdown" in link && link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onFocus={() => setServicesOpen(true)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setServicesOpen(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setServicesOpen(false);
                    }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "relative inline-flex items-center gap-1 px-3 py-2 text-[13.5px] transition-colors duration-200",
                        active ? "text-gold-light" : "text-mist/85 hover:text-mist",
                      )}
                      aria-expanded={servicesOpen}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          servicesOpen && "rotate-180",
                        )}
                        strokeWidth={1.25}
                      />
                      <span
                        className={cn(
                          "absolute inset-x-3 -bottom-1 h-px origin-left bg-gold transition-transform duration-300 ease-premium",
                          active || servicesOpen ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                    <div
                      className={cn(
                        "absolute left-1/2 top-full z-20 -translate-x-1/2 pt-4 transition duration-200 ease-premium",
                        servicesOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-1 opacity-0",
                      )}
                    >
                      <div className="w-80 border border-white/[0.08] bg-night-850/[0.98] p-2 shadow-nav backdrop-blur-md">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={service.href}
                            className="flex items-baseline gap-3 px-3 py-2.5 text-sm text-mist/85 transition-colors duration-200 hover:bg-white/[0.04] hover:text-mist"
                          >
                            <span className="text-[11px] tracking-[0.2em] text-gold">
                              {service.index}
                            </span>
                            {service.shortTitle}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "group relative px-3 py-2 text-[13.5px] transition-colors duration-200",
                    active ? "text-gold-light" : "text-mist/85 hover:text-mist",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-1 h-px origin-left bg-gold transition-transform duration-300 ease-premium",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <span
            className="hidden items-center gap-1 pl-4 text-[12px] tracking-[0.18em] text-mist/80 xl:inline-flex"
            aria-label="Γλώσσα: Ελληνικά"
            title="Ελληνικά"
          >
            ΕΛ
          </span>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-mist xl:hidden"
            aria-label="Άνοιγμα μενού πλοήγησης"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" strokeWidth={1.25} />
          </button>
        </div>
      </header>
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
