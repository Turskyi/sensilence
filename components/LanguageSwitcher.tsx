"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LOCALE_COOKIE_NAME,
  type Locale,
  getDictionary,
} from "@/lib/i18n";
import { usePathname, useRouter } from "next/navigation";

import { useId } from "react";

function UkraineFlag({ className = "size-4 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="8" fill="#0057B7" />
      <rect x="2" y="12" width="20" height="8" fill="#FFD700" />
    </svg>
  );
}

function UkFlag({ className = "size-4 shrink-0" }: { className?: string }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <clipPath id={clipId}>
        <rect x="2" y="4" width="20" height="16" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect x="2" y="4" width="20" height="16" fill="#012169" />
        <path d="M2,4 L22,20 M22,4 L2,20" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M2,4 L22,20 M22,4 L2,20" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M12,4 V20 M2,12 H22" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M12,4 V20 M2,12 H22" stroke="#C8102E" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function LanguageSwitcher({ lang }: { lang: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const dict = getDictionary(lang);

  const switchLanguage = (nextLang: string) => {
    if (nextLang !== "uk" && nextLang !== "en") return;
    if (nextLang === lang) return;

    document.cookie = `${LOCALE_COOKIE_NAME}=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;

    const suffix = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), "");
    const search = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.push(`/${nextLang}${suffix}${search}${hash}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={`${dict.languageSwitcher.buttonLabel}: ${
              lang === "uk"
                ? dict.languageSwitcher.ukrainian
                : dict.languageSwitcher.english
            }`}
            className="gap-1.5"
          />
        }
      >
        {lang === "uk" ? <UkraineFlag /> : <UkFlag />}
        <span className="text-xs font-semibold uppercase">
          {lang === "uk" ? "UA" : "EN"}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-44">
        <DropdownMenuRadioGroup value={lang} onValueChange={switchLanguage}>
          <DropdownMenuLabel>{dict.languageSwitcher.menuTitle}</DropdownMenuLabel>
          <DropdownMenuRadioItem value="uk">
            <UkraineFlag />
            <span>{dict.languageSwitcher.ukrainian}</span>
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="en">
            <UkFlag />
            <span>{dict.languageSwitcher.english}</span>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
