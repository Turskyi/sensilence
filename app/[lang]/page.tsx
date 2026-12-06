import { buttonVariants } from "@/components/ui/button";
import { getDictionary, isValidLocale, resolveLocale } from "@/lib/i18n";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(resolveLocale(lang));
  return {
    title: dict.meta.homeTitle,
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 py-12 text-center md:flex-row md:text-start lg:gap-12">
      <div className="max-w-prose space-y-3">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
          Відчуття.Тиші
          <span className="mt-2 block bg-linear-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
            Sense.Of.Silence
          </span>
        </h1>
        <p className="text-lg text-muted-foreground">{dict.home.subtitle}</p>
        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <Link
            href={`/${lang}/songs`}
            className={buttonVariants({ size: "lg" })}
          >
            {dict.home.listenCta}
          </Link>
          <Link
            href="https://www.facebook.com/sensilence"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Facebook
          </Link>
          <Link
            href="https://www.instagram.com/sensilence/"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Instagram
          </Link>
        </div>
      </div>
    </main>
  );
}
