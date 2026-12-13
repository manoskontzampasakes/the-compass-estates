import Link from "next/link";
import { Building2, CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { company, corporate, navLinks } from "@/data/company";
import { services } from "@/data/services";
import { CompassMark, Logo } from "@/components/shared/Logo";
import { formatPhoneHref } from "@/lib/utils";

const linkClass =
  "inline-flex min-h-[40px] items-center text-sm text-mist/70 transition-colors duration-200 hover:text-gold-light lg:min-h-0";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-night-950 text-mist">
      <CompassMark className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] opacity-[0.05] lg:-right-10" />

      <div className="container-site relative grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="col-span-2 lg:col-span-4">
          <Logo />
          <p className="mt-7 max-w-sm text-sm leading-relaxed text-mist/65">
            Κατασκευάζουμε, αναπτύσσουμε και αξιοποιούμε ακίνητα με τεχνική
            αρτιότητα, επενδυτική προοπτική και μακροχρόνια αξία.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-mist/75">
            {company.phone && (
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.25} />
                <a href={formatPhoneHref(company.phone)} className="hover:text-gold-light">
                  {company.phone}
                </a>
              </li>
            )}
            {company.email && (
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold" strokeWidth={1.25} />
                <a href={`mailto:${company.email}`} className="break-all hover:text-gold-light">
                  {company.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        <nav className="lg:col-span-2" aria-label="Πλοήγηση υποσέλιδου">
          <p className="text-[13px] font-medium text-mist">Πλοήγηση</p>
          <ul className="mt-3 lg:mt-5 lg:space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/diadikasia" className={linkClass}>
                Η Διαδικασία
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="text-[13px] font-medium text-mist">Δραστηριότητες</p>
          <ul className="mt-3 lg:mt-5 lg:space-y-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className={linkClass}>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-4 lg:border-l lg:border-white/[0.08] lg:pl-10">
          <p className="text-[13px] font-medium text-mist">Στοιχεία Εταιρείας</p>
          <p className="mt-5 text-sm font-semibold tracking-[0.02em] text-mist">
            {corporate.legalName}
          </p>
          <ul className="mt-4 space-y-3.5 text-sm text-mist/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <span>
                Έδρα: {company.address ?? corporate.seat}
              </span>
            </li>
            <li className="flex gap-3">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <span>Ημερομηνία σύστασης: {corporate.founded}</span>
            </li>
            <li className="flex gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <span className="leading-relaxed">
                Αντικείμενο δραστηριότητας: {corporate.activity}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/[0.07]">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-mist/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {corporate.legalName} · {corporate.descriptor}. Με
            επιφύλαξη παντός δικαιώματος.
          </p>
          <Link
            href="/politiki-aporritou"
            className="inline-flex min-h-[40px] items-center transition-colors duration-200 hover:text-gold-light lg:min-h-0"
          >
            Πολιτική Απορρήτου
          </Link>
        </div>
      </div>
    </footer>
  );
}
