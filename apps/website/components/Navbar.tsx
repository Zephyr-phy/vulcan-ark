import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { nav, brand } from "@/content/site";
import { Button } from "./Button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <LogoMark />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-ink">{brand.name}</div>
            <div className="text-xs text-muted">Fireground assistance system</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted hover:text-ink transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/contact" variant="secondary" className="hidden sm:inline-flex">
            {brand.ctaPrimary}
          </Button>
          <Button href="/system" variant="primary">
            System
          </Button>
        </div>
      </div>
    </header>
  );
}
