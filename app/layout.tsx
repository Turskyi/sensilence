import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// No SITE_URL yet - no domain bought, no Vercel deploy yet.
// Do NOT invent one. metadataBase / openGraph.url are omitted until we have a real domain.
// When you get a domain, add it back here.

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: {
    template: "%s | Відчуття.Тиші",
    default: "Відчуття.Тиші",
  },
  description:
    "«Відчуття.Тиші» (Sense.Of.Silence) та Zigmund Afraid. Український рок-гурт, створений 10 вересня 2004 року в Запоріжжі. Слухайте всі пісні онлайн.",
  keywords: [
    "Відчуття.Тиші",
    "Sense.Of.Silence",
    "Відчуття.Тиші",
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
    locale: "en_US",
    siteName: "Відчуття.Тиші",
    title: "Відчуття.Тиші",
    description:
      "«Відчуття.Тиші» (Sense.Of.Silence) та Zigmund Afraid. Слухайте всі пісні онлайн.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Відчуття.Тиші live",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Відчуття.Тиші",
    description:
      "«Відчуття.Тиші» (Sense.Of.Silence) та Zigmund Afraid. Слухайте всі пісні онлайн.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/music", label: "Music" },
  { href: "/gallery", label: "Photos" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Only links we KNOW exist - from your messages / Play Store / Facebook
const SOCIAL_LINKS = [
  { href: "https://www.facebook.com/sensilence", label: "Facebook" },
  { href: "https://www.facebook.com/groups/senseofsilence", label: "Facebook Group" },
  { href: "https://www.instagram.com/sensilence/", label: "Instagram" },
  {
    href: "https://play.google.com/store/apps/details?id=com.music.android.sensilence",
    label: "Android App",
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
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
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
              <Link href="/" className="text-lg font-bold tracking-[0.2em]">
                Відчуття.Тиші
              </Link>
              <div className="hidden items-center gap-6 sm:flex">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/music"
                className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                ▶ Play
              </Link>
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          {/* Simple footer for now - will become <Footer /> later */}
          <footer className="border-t border-border/40">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
              {/* Year is hardcoded - new Date() breaks prerendering in Next.js 16 Cache Components */}
              <p className="text-sm text-muted-foreground">
                © 2026 Відчуття.Тиші
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                {SOCIAL_LINKS.map((link) => (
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
