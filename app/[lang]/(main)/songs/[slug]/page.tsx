import {
  LOCALES,
  Locale,
  SITE_URL,
  getDictionary,
  getLocalizedAlbumTitle,
  getLocalizedSongTitle,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import { getAllSongs, getSongBySlug } from "@/lib/songs";
import type { Song } from "@prisma/client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SongItem from "../SongItem";

const STATIC_DATE = new Date("2026-12-18T00:00:00.000Z");

export const instant = false;

export async function generateStaticParams() {
  const songs = getAllSongs();
  const params: { lang: Locale; slug: string }[] = [];

  for (const lang of LOCALES) {
    for (const song of songs) {
      params.push({ lang, slug: song.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/songs/[slug]">): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = resolveLocale(rawLang);
  const song = getSongBySlug(slug);

  if (!song) {
    return {};
  }

  const localizedTitle = getLocalizedSongTitle(song.title, lang);
  const hasLyrics = Boolean(song.lyrics?.trim());

  let pageTitle = "";
  if (lang === "uk") {
    pageTitle = hasLyrics
      ? `${song.title} - Відчуття.Тиші, текст пісні`
      : `${song.title} - Відчуття.Тиші`;
  } else {
    pageTitle = hasLyrics
      ? `${localizedTitle} - Відчуття.Тиші, lyrics`
      : `${localizedTitle} - Відчуття.Тиші`;
  }

  const albumTitle = getLocalizedAlbumTitle(
    song.album.slug,
    song.album.title,
    lang,
  );

  const description = hasLyrics
    ? lang === "uk"
      ? `Текст та аудіо пісні «${song.title}» з альбому «${albumTitle}» гурту «Відчуття.Тиші».`
      : `Lyrics and audio for "${localizedTitle}" from the album "${albumTitle}" by Sense.Of.Silence.`
    : lang === "uk"
      ? `Слухайте пісню «${song.title}» з альбому «${albumTitle}» гурту «Відчуття.Тиші».`
      : `Listen to "${localizedTitle}" from the album "${albumTitle}" by Sense.Of.Silence.`;

  const coverImageUrl = song.coverUrl ?? song.album.coverUrl;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      absolute: pageTitle,
    },
    description,
    alternates: {
      canonical: `${SITE_URL}/${lang}/songs/${song.slug}`,
      languages: {
        uk: `${SITE_URL}/uk/songs/${song.slug}`,
        en: `${SITE_URL}/en/songs/${song.slug}`,
        "x-default": `${SITE_URL}/uk/songs/${song.slug}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description,
      url: `${SITE_URL}/${lang}/songs/${song.slug}`,
      type: "music.song",
      images: coverImageUrl ? [{ url: coverImageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: coverImageUrl ? [coverImageUrl] : undefined,
    },
  };
}

export default async function SongPage({
  params,
}: PageProps<"/[lang]/songs/[slug]">) {
  const { lang: rawLang, slug } = await params;
  if (!isValidLocale(rawLang)) {
    notFound();
  }
  const lang = rawLang;
  const song = getSongBySlug(slug);

  if (!song) {
    notFound();
  }

  const dict = getDictionary(lang);
  const localizedSongTitle = getLocalizedSongTitle(song.title, lang);
  const localizedAlbumTitle = getLocalizedAlbumTitle(
    song.album.slug,
    song.album.title,
    lang,
  );

  const prismaCompatibleSong: Song = {
    id: song.slug,
    title: song.title,
    trackNumber: song.trackNumber,
    coverUrl: song.coverUrl ?? song.album.coverUrl,
    audioUrl: song.audioUrl,
    karaokeAudioUrl: song.karaokeAudioUrl,
    lyrics: song.lyrics,
    band: song.band,
    albumId: song.album.slug,
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
  };

  const musicRecordingLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: localizedSongTitle,
    url: `${SITE_URL}/${lang}/songs/${song.slug}`,
    byArtist: {
      "@type": "MusicGroup",
      name: "Відчуття.Тиші",
      url: SITE_URL,
    },
    inAlbum: {
      "@type": "MusicAlbum",
      name: localizedAlbumTitle,
    },
    ...(song.audioUrl ? { audio: song.audioUrl } : {}),
    ...(song.lyrics
      ? {
          lyrics: {
            "@type": "Lyrics",
            text: song.lyrics,
          },
        }
      : {}),
  };

  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(musicRecordingLd),
        }}
      />

      {/* Navigation Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center justify-between text-sm text-muted-foreground border-b border-border/40 pb-4"
      >
        <Link
          href={`/${lang}/songs`}
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors font-medium"
        >
          <ChevronLeft className="size-4" />
          {dict.nav.songs}
        </Link>
        <span className="text-xs font-semibold uppercase tracking-wider bg-muted px-2.5 py-1 rounded-full text-muted-foreground">
          {localizedAlbumTitle}
        </span>
      </nav>

      {/* Song Header & Player */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
            {localizedSongTitle}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {dict.songItem.track} {song.trackNumber} · {localizedAlbumTitle}
          </p>
        </div>

        <div className="max-w-sm">
          <SongItem song={prismaCompatibleSong} lang={lang} />
        </div>
      </div>

      {/* Static Lyrics for SEO Crawlers */}
      {song.lyrics && (
        <section className="space-y-3 pt-6 border-t border-border/40">
          <h2 className="text-xl font-bold text-foreground">
            {lang === "uk" ? "Текст пісні" : "Lyrics"}
          </h2>
          <pre className="bg-muted/50 rounded-xl p-4 sm:p-6 font-sans text-base sm:text-lg leading-relaxed wrap-break-word whitespace-pre-wrap text-foreground/90">
            {song.lyrics}
          </pre>
        </section>
      )}

      {/* Previous / Next Song Links in Album */}
      <nav
        aria-label={
          lang === "uk" ? "Навігація по альбому" : "Album navigation"
        }
        className="grid grid-cols-2 gap-4 border-t border-border/40 pt-6"
      >
        <div>
          {song.prevSong ? (
            <Link
              href={`/${lang}/songs/${song.prevSong.slug}`}
              className="group flex flex-col items-start gap-1 rounded-lg border border-border/50 p-3.5 transition-colors hover:border-foreground/30 hover:bg-muted/30"
            >
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground">
                <ChevronLeft className="size-3.5" />
                {lang === "uk" ? "Попередній трек" : "Previous track"}
              </span>
              <span className="text-sm font-semibold text-foreground line-clamp-1">
                {getLocalizedSongTitle(song.prevSong.title, lang)}
              </span>
            </Link>
          ) : <div />}
        </div>

        <div>
          {song.nextSong ? (
            <Link
              href={`/${lang}/songs/${song.nextSong.slug}`}
              className="group flex flex-col items-end gap-1 rounded-lg border border-border/50 p-3.5 text-right transition-colors hover:border-foreground/30 hover:bg-muted/30"
            >
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground">
                {lang === "uk" ? "Наступний трек" : "Next track"}
                <ChevronRight className="size-3.5" />
              </span>
              <span className="text-sm font-semibold text-foreground line-clamp-1">
                {getLocalizedSongTitle(song.nextSong.title, lang)}
              </span>
            </Link>
          ) : <div />}
        </div>
      </nav>
    </main>
  );
}
