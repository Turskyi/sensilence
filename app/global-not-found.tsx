import { DEFAULT_LOCALE, getDictionary } from "@/lib/i18n";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

const dict = getDictionary(DEFAULT_LOCALE);

export const metadata: Metadata = {
  title: `404 — ${dict.meta.siteName}`,
  description: dict.notFound.description,
};

export default function GlobalNotFound() {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col items-center justify-center gap-4 bg-background px-4 text-center text-foreground">
        <h1 className="text-3xl font-bold">{dict.notFound.title}</h1>
        <p className="text-muted-foreground">{dict.notFound.description}</p>
        <a
          href={`/${DEFAULT_LOCALE}`}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80"
        >
          {dict.notFound.backHome}
        </a>
      </body>
    </html>
  );
}
