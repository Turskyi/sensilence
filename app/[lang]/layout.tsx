import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import {
  LOCALES,
  getDictionary,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);
  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ||
        (process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000"),
    ),
    title: {
      template: dict.meta.titleTemplate,
      default: dict.meta.siteName,
    },
    description: dict.meta.description,
    keywords: [
      "Відчуття.Тиші",
      "Sense.Of.Silence",
      "Zigmund Afraid",
      "Ukrainian rock band",
      "Zaporizhzhia band",
      "Zombie",
      "Crime EP",
    ],
    authors: [{ name: "Відчуття.Тиші" }],
    creator: "Відчуття.Тиші",
    openGraph: {
      type: "website",
      locale: dict.meta.ogLocale,
      siteName: dict.meta.siteName,
      title: dict.meta.siteName,
      description: dict.meta.description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: dict.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteName,
      description: dict.meta.description,
      images: ["/opengraph-image.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/music`, label: dict.nav.music },
    { href: `/${lang}/gallery`, label: dict.nav.photos },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  const socialLinks = [
    { href: "https://www.facebook.com/sensilence", label: dict.footer.facebook },
    {
      href: "https://www.facebook.com/groups/senseofsilence",
      label: dict.footer.facebookGroup,
    },
    { href: "https://www.instagram.com/sensilence/", label: dict.footer.instagram },
    {
      href: "https://play.google.com/store/apps/details?id=com.music.android.sensilence",
      label: dict.footer.androidApp,
    },
  ];

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {/* Simple header for now - will become <Navbar /> later */}
          <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
              <Link
                href={`/${lang}`}
                className="text-lg font-bold tracking-[0.2em]"
              >
                {dict.nav.brand}
              </Link>
              <div className="hidden items-center gap-6 sm:flex">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <LanguageSwitcher lang={lang} />
                <Link
                  href={`/${lang}/music`}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                >
                  {dict.nav.playCta}
                </Link>
              </div>
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          {/* Simple footer for now - will become <Footer /> later */}
          <footer className="border-t border-border/40">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
              {/* Year is hardcoded - new Date() breaks prerendering in Next.js 16 Cache Components */}
              <p className="text-sm text-muted-foreground">
                {dict.footer.copyright}
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </footer>

          {/* TODO NEXT: <AudioPlayer /> - persistent player bar goes here, above Toaster */}
          {/* It must live inside ThemeProvider and OUTSIDE <main>, so it keeps playing on page change */}

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
