import {
  SITE_URL,
  getDictionary,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);
  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.privacy.title,
    description: dict.privacy.intro,
    alternates: {
      canonical: `${SITE_URL}/${lang}/privacy`,
      languages: {
        uk: `${SITE_URL}/uk/privacy`,
        en: `${SITE_URL}/en/privacy`,
        "x-default": `${SITE_URL}/uk/privacy`,
      },
    },
    openGraph: {
      title: `${dict.privacy.title} | ${dict.meta.siteName}`,
      description: dict.privacy.intro,
      url: `${SITE_URL}/${lang}/privacy`,
    },
  };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[lang]/privacy">) {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {dict.privacy.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          {dict.privacy.lastUpdated}
        </p>

        <p className="text-base leading-relaxed text-foreground/90">
          {dict.privacy.intro}
        </p>

        <div className="space-y-6 pt-4">
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">
              {dict.privacy.sections.webAnalytics.title}
            </h2>
            <p className="text-base leading-relaxed text-foreground/90">
              {dict.privacy.sections.webAnalytics.content}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">
              {dict.privacy.sections.iosApp.title}
            </h2>
            <p className="text-base leading-relaxed text-foreground/90">
              {dict.privacy.sections.iosApp.content}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-foreground">
              {dict.privacy.sections.contact.title}
            </h2>
            <p className="text-base leading-relaxed text-foreground/90">
              {dict.privacy.sections.contact.content}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
