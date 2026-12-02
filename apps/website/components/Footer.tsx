import Link from "next/link";
import { brand, nav, contact } from "@/content/site";
import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <LogoMark />
              <div className="text-sm font-semibold text-ink">{brand.name}</div>
            </div>
            <p className="mt-4 text-sm text-muted leading-relaxed">
              {brand.shortBlurb}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-muted">
                Site
              </div>
              <ul className="mt-4 space-y-2">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link className="text-sm text-muted hover:text-ink" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-muted">
                Contact
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>{contact.location}</li>
                <li>
                  <a className="hover:text-ink" href={"mailto:" + contact.email}>
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-muted">
                Notes
              </div>
              <p className="mt-4 text-sm text-muted leading-relaxed">
                This site is designed to be evaluator-friendly: clear, minimal, and focused on evidence.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-6 text-xs text-muted">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span className="text-gold/70">White · Light Gold · Lake Blue</span>
        </div>
      </div>
    </footer>
  );
}
