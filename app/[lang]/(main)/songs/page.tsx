import {
  SITE_URL,
  getDictionary,
  getLocalizedAlbumTitle,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import prisma from "@/lib/prisma";
import type { AlbumCategory, Band } from "@prisma/client";
import { getAllAlbums, getSongSlug } from "@/lib/songs";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SongItem from "./SongItem";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/songs">): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = resolveLocale(rawLang);
  const dict = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.songsTitle,
    description: dict.meta.description,
    alternates: {
      canonical: `${SITE_URL}/${lang}/songs`,
      languages: {
        uk: `${SITE_URL}/uk/songs`,
        en: `${SITE_URL}/en/songs`,
        "x-default": `${SITE_URL}/uk/songs`,
      },
    },
    openGraph: {
      title: `${dict.meta.songsTitle} | ${dict.meta.siteName}`,
      description: dict.meta.description,
      url: `${SITE_URL}/${lang}/songs`,
    },
  };
}

const STATIC_DATE = new Date("2026-12-18T00:00:00.000Z");

async function getAlbums() {
  "use cache";
  try {
    const dbAlbums = await prisma.album.findMany({
      orderBy: {
        sortOrder: "asc",
      },
      include: {
        songs: {
          orderBy: {
            trackNumber: "asc",
          },
        },
      },
    });
    if (dbAlbums && dbAlbums.length > 0) {
      return dbAlbums;
    }
  } catch {
    // Fallback to static JSON source if database query fails or is empty
  }

  return getAllAlbums().map((album) => ({
    id: album.slug,
    slug: album.slug,
    category: album.category as AlbumCategory,
    title: album.title,
    band: album.band as Band,
    coverUrl: album.coverUrl,
    description: null,
    sortOrder: album.sortOrder,
    createdAt: STATIC_DATE,
    updatedAt: STATIC_DATE,
    songs: album.songs.map((song) => ({
      id: getSongSlug(song.title),
      title: song.title,
      trackNumber: song.trackNumber,
      coverUrl: song.coverUrl ?? album.coverUrl,
      audioUrl: song.audioUrl,
      karaokeAudioUrl: song.karaokeAudioUrl,
      lyrics: song.lyrics,
      band: album.band as Band,
      albumId: album.slug,
      createdAt: STATIC_DATE,
      updatedAt: STATIC_DATE,
    })),
  }));
}

export default async function Page({ params }: PageProps<"/[lang]/songs">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const albums = await getAlbums();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-3 py-6">
      <div className="relative isolate h-50 w-full overflow-hidden rounded-2xl bg-black sm:h-70">
        <Image
          src="/images/band/keys-hands-bw.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/55 to-black/20" />
        <div className="relative z-10 flex h-full flex-col justify-center space-y-1 px-6 sm:px-10">
          <h1 className="text-3xl font-bold">{dict.songsPage.heading}</h1>
          <p>{dict.songsPage.subtitle}</p>
        </div>
      </div>
      {albums.length === 0 ? (
        <p className="text-muted-foreground">{dict.songsPage.empty}</p>
      ) : (
        <div className="space-y-8">
          {albums.map((album) => (
            <section key={album.id} className="space-y-3">
              <h2 className="text-2xl font-bold">
                {getLocalizedAlbumTitle(album.slug, album.title, lang)}
              </h2>
              <div className="flex w-full grid-cols-2 flex-col gap-3 sm:grid md:grid-cols-3 lg:grid-cols-4">
                {album.songs.map((song) => (
                  <SongItem key={song.id} song={song} lang={lang} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
