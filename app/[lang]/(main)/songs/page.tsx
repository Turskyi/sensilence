import {
  getDictionary,
  getLocalizedAlbumTitle,
  isValidLocale,
  resolveLocale,
} from "@/lib/i18n";
import prisma from "@/lib/prisma";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import SongItem from "./SongItem";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/songs">): Promise<Metadata> {
  const { lang } = await params;
  const dict = getDictionary(resolveLocale(lang));
  return {
    title: dict.meta.songsTitle,
  };
}

async function getAlbums() {
  "use cache";
  return prisma.album.findMany({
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
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">{dict.songsPage.heading}</h1>
        <p>{dict.songsPage.subtitle}</p>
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
