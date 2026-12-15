import LanguageSwitcher from "@/components/LanguageSwitcher";
import { type Locale, getDictionary } from "@/lib/i18n";
import Link from "next/link";

export default function Navbar({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/songs`, label: dict.nav.music },
    { href: `/${lang}#photos`, label: dict.nav.photos },
    { href: `/${lang}#about`, label: dict.nav.about },
    { href: `/${lang}#contacts`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 lg:flex-nowrap">
        <Link
          href={`/${lang}`}
          className="shrink-0 text-lg font-bold tracking-tight sm:text-xl"
        >
          {dict.nav.brand}
        </Link>
        <nav
          aria-label="Main navigation"
          className="order-3 w-full overflow-x-auto lg:order-2 lg:w-auto"
        >
          <div className="flex min-w-max items-center gap-5 py-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
          <LanguageSwitcher lang={lang} />
          <Link
            href={`/${lang}/songs`}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {dict.nav.playCta.replace(/^▶\s*/, "")}
          </Link>
        </div>
      </div>
    </header>
  );
}
