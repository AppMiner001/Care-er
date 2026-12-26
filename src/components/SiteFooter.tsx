import { Link } from "@tanstack/react-router";
import { company } from "@/lib/site-config";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer id="sidfot" className="bg-[var(--color-ink)] text-[var(--color-background)]">
      <div className="container-care py-10 md:py-16">
        <div className="grid md:grid-cols-[1.8fr_1fr_1fr] gap-14 md:gap-12">
          {/* Brand */}
          <div>
            <Logo className="!text-[var(--color-background)] [&_img]:brightness-0 [&_img]:invert" />
            <p
              className="mt-6 text-sm text-[var(--color-background)]/42 max-w-xs leading-relaxed"
              style={{ fontWeight: 300, lineHeight: 1.7 }}
            >
              <span
                className="text-[var(--color-background)]/65 leading-relaxed block"
                style={{ fontWeight: 300, lineHeight: 1.7 }}
              >
                Vi utvecklar människor, beteenden och arbetssätt genom Rekrytering, Bemanning,
                Utbildning och Transformation — för organisationer som vet att kundmötet är deras
                viktigaste tillgång.
              </span>
            </p>
            <p className="mt-8 text-[0.65rem] text-[var(--color-background)]/22 tracking-[0.08em]">
              care-er AB
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="eyebrow text-[var(--color-background)]/55 mb-6">Tjänster</p>
            <ul className="space-y-3.5 text-sm">
              {[
                { to: "/tjanster/rekrytering", label: "Rekrytering" },
                { to: "/tjanster/bemanning", label: "Bemanning" },
                { to: "/tjanster/utbildning", label: "Utbildning" },
                { to: "/tjanster/change", label: "Transformation" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--color-background)]/70 hover:text-[var(--color-background)] transition-colors duration-200"
                    style={{ fontWeight: 300 }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow text-[var(--color-background)]/55 mb-6">Kontakt</p>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-[var(--color-background)]/75 hover:text-[var(--color-background)] transition-colors duration-200"
                  style={{ fontWeight: 300 }}
                >
                  {company.email}
                </a>
              </li>
              <li className="text-[var(--color-background)]/60" style={{ fontWeight: 300 }}>
                {company.street}
                <br />
                {company.postalCode} {company.city}
              </li>
              <li>
                <a
                  href={`tel:${company.phone.replaceAll(" ", "")}`}
                  className="text-[var(--color-background)]/75 hover:text-[var(--color-background)] transition-colors duration-200"
                  style={{ fontWeight: 300 }}
                >
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-background)]/75 hover:text-[var(--color-background)] transition-colors duration-200 inline-flex items-center gap-1.5 group"
                  style={{ fontWeight: 300 }}
                >
                  LinkedIn
                  <span
                    aria-hidden
                    className="transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs"
                  >
                    ↗
                  </span>
                </a>
              </li>
              {[
                { to: "/om-oss", label: "Om care-er" },
                { to: "/karriar", label: "Karriär" },
                { to: "/integritet", label: "Integritet" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[var(--color-background)]/75 transition-colors duration-200 hover:text-[var(--color-background)]"
                    style={{ fontWeight: 300 }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 md:mt-12 pt-7 border-t border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4 text-[0.65rem] text-[var(--color-background)]/24 tracking-[0.04em]">
          <p className="text-[var(--color-background)]/50">
            © {new Date().getFullYear()} Care-er AB · Alla rättigheter förbehållna.
          </p>
          <p
            className="font-medium tracking-[0.10em] text-[var(--color-background)]/60 uppercase"
            style={{ fontSize: "0.65rem" }}
          >
            Vi bygger kundlojalitet.
          </p>
        </div>
      </div>
    </footer>
  );
}
