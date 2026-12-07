import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, navLinks } from "@/data/company";
import { homeServices } from "@/data/services";
import { Logo } from "@/components/shared/Logo";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75 sm:mt-6">
              {company.aboutShort}
            </p>
            <div className="mt-5 hairline sm:mt-6" />
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Πλοήγηση
            </h3>
            <ul className="mt-4 space-y-2.5 sm:mt-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Υπηρεσίες
            </h3>
            <ul className="mt-4 space-y-2.5 sm:mt-5">
              {homeServices.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
              Επικοινωνία
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80 sm:mt-5">
              <li>
                <a
                  href={formatPhoneHref(company.phone)}
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-flex min-w-0 items-center gap-2 break-all transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand" />
                  {company.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. Με επιφύλαξη παντός
            δικαιώματος.
          </p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
