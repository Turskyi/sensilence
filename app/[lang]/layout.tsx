import { GoogleTagManager } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "./(main)/Navbar";
import {
  LOCALES,
  getDictionary,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <GoogleTagManager gtmId="GTM-WPJHTRTZ" />
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar lang={lang} />

          <div className="flex-1">{children}</div>

          {/* TODO NEXT: <AudioPlayer /> - persistent player bar goes here, above Toaster */}
          {/* It must live inside ThemeProvider and OUTSIDE <main>, so it keeps playing on page change */}

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
