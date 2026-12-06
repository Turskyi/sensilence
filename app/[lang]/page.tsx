import { buttonVariants } from "@/components/ui/button";
import { getDictionary, isValidLocale, resolveLocale } from "@/lib/i18n";
import { Metadata } from "next";
import Image from "next/image";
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
  const sectionCopy =
    lang === "uk"
      ? "Слухайте в оригіналі або караоке, читайте текст під час прослуховування."
      : "Listen in original or karaoke version, read lyrics while you listen.";

  return (
    <main className="bg-black text-white">
      <section
        aria-labelledby="home-title"
        className="relative h-[200svh]"
      >
        <div
          className="sticky top-0 z-0 flex h-[80svh] items-end overflow-hidden bg-cover bg-center px-5 py-16 sm:items-center sm:px-8 lg:h-[100svh]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(0 0 0 / 78%), rgb(0 0 0 / 32%)), linear-gradient(0deg, rgb(0 0 0 / 45%), transparent 65%), url('/images/band/hero-singer-bw.jpg')",
          }}
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-3xl space-y-5">
              <h1
                id="home-title"
                className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl"
              >
                Відчуття.Тиші
                {lang === "en" && (
                  <span className="mt-2 block text-3xl text-white/85 sm:text-4xl lg:text-6xl">
                    Sense.Of.Silence
                  </span>
                )}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {dict.home.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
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
                <Link
                  href="https://play.google.com/store/apps/details?id=com.music.android.sensilence"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${dict.footer.androidApp} — Google Play`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/40 bg-black px-3 py-1.5 text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-6 shrink-0"
                  >
                    <path
                      d="M4 3.2v17.6L13 12 4 3.2Z"
                      fill="#34A853"
                    />
                    <path
                      d="m4 3.2 11.3 6.1L13 12 4 3.2Z"
                      fill="#FBBC04"
                    />
                    <path
                      d="m13 12 2.3 2.7L4 20.8 13 12Z"
                      fill="#4285F4"
                    />
                    <path
                      d="m15.3 9.3 4.1 2.2a.6.6 0 0 1 0 1.1l-4.1 2.2L13 12l2.3-2.7Z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span className="flex flex-col items-start leading-tight">
                    <span className="text-[9px] font-medium uppercase tracking-wide text-white/75">
                      {lang === "uk" ? "Завантажте з" : "Get it on"}
                    </span>
                    <span className="text-base font-semibold tracking-tight">
                      Google Play
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="about-title"
        className="relative z-10 -mt-[120svh] scroll-mt-24 bg-black px-5 py-20 sm:px-8 lg:-mt-[100svh] lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <div className="space-y-6">
            <h2 id="about-title" className="text-3xl font-bold sm:text-4xl">
              {dict.nav.about}
            </h2>
            <p className="max-w-prose leading-relaxed text-white/75">
              {lang === "uk"
                ? "«Відчуття.Тиші» - український гурт, створений 10 вересня 2004 року в Запоріжжі."
                : "Відчуття.Тиші is a Ukrainian band formed in Zaporizhzhia on September 10, 2004."}
            </p>
            <details className="group space-y-4">
              <summary
                className={`${buttonVariants({ variant: "outline" })} w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
              >
                <span className="group-open:hidden">
                  {lang === "uk" ? "Розгорнути" : "Expand"}
                </span>
                <span className="hidden group-open:inline">
                  {lang === "uk" ? "Згорнути" : "Collapse"}
                </span>
              </summary>
              <div className="max-w-prose space-y-4 leading-relaxed text-white/75">
                {lang === "uk" ? (
                  <>
                    <p>
                      Гурт заснували вокаліст Євген Довгий, барабанщик Дмитро
                      Сандуленко та гітарист Семен Барабанов. Після кількох
                      зустрічей, присвячених майбутній співпраці, музиканти
                      провели першу репетицію 10 вересня 2004 року.
                    </p>
                    <p>
                      У музиці гурту поєднуються інді-рокові балади й
                      альтернативний рок із прогресивними експериментами; її
                      ліричність контрастує з гучнішим, жорсткішим звучанням.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Vocalist Yevhen Dovhyi formed the band with drummer
                      Dmytro Sandulenko and guitarist Semen Barabanov. After
                      several meetings to discuss working together, they held
                      their first rehearsal on September 10, 2004.
                    </p>
                    <p>
                      The article describes a mix of indie-rock ballads and
                      alternative rock with progressive experimentation, where
                      lyrical writing contrasts with a louder, heavier sound.
                    </p>
                  </>
                )}
              </div>
            </details>
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://uk.wikipedia.org/wiki/Відчуття.Тиші"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                {lang === "uk" ? "Вікіпедія" : "Wikipedia"}
              </Link>
              <Link
                href="https://www.facebook.com/sensilence"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                Facebook
              </Link>
              <Link
                href="https://www.instagram.com/sensilence/"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline" })}
              >
                Instagram
              </Link>
            </div>
          </div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/band/band-lineup-outside.jpg"
              alt="Відчуття.Тиші — фото гурту"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="listen-band-title"
        className="relative z-10 bg-black lg:h-[76svh]"
      >
        <div className="relative lg:sticky lg:top-16 lg:flex lg:h-[calc(100svh_-_4rem)] lg:items-start">
          <div className="relative grid w-full grid-cols-1 lg:grid-cols-3">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/band/band-walking-forest.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="relative hidden aspect-[4/3] lg:block">
              <Image
                src="/images/band/live-keys-blue.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                loading="eager"
                className="object-cover object-center"
              />
            </div>
            <div className="relative hidden aspect-[4/3] lg:block">
              <Image
                src="/images/band/shooting.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-5 text-center sm:px-8 lg:gap-5">
              <h2
                id="listen-band-title"
                className="text-3xl font-bold sm:text-4xl lg:text-5xl"
              >
                {dict.home.listenCta}
              </h2>
              <p className="max-w-3xl leading-relaxed text-white/85">
                {sectionCopy}
              </p>
              <Link
                href={`/${lang}/songs`}
                className={buttonVariants({ size: "lg" })}
              >
                {dict.home.listenCta} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contacts"
        aria-labelledby="contacts-title"
        className="relative z-10 scroll-mt-24 border-t border-white/10 bg-black px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="mx-auto w-full max-w-7xl space-y-6">
          <h2 id="contacts-title" className="text-3xl font-bold sm:text-4xl">
            {dict.nav.contact}
          </h2>
          <footer className="border-t border-white/10 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/65">
                © 2026 «Відчуття.Тиші»
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <Link
                  href="https://www.facebook.com/sensilence"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/70 hover:text-white"
                >
                  Facebook
                </Link>
                <Link
                  href="https://www.instagram.com/sensilence/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/70 hover:text-white"
                >
                  Instagram
                </Link>

              </div>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
