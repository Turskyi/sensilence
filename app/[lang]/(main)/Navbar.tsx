"use client";

import { type Locale, getDictionary } from "@/lib/i18n";
import Link from "next/link";

export default function Navbar({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);

  return (
    <header className="shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 p-3">
        <Link href={`/${lang}`} className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">
            {dict.nav.brand}
          </span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href={`/${lang}`}
            className="text-sm font-medium hover:underline"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${lang}/songs`}
            className="text-sm font-medium hover:underline"
          >
            {dict.nav.songs}
          </Link>
          <Link
            href="https://www.facebook.com/sensilence"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline"
          >
            Facebook
          </Link>
          <Link
            href="https://www.instagram.com/sensilence/"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline"
          >
            Instagram
          </Link>
        </nav>
      </div>
    </header>
  );
}
