import prisma from "@/lib/prisma";
import { Metadata } from "next";
import SongItem from "./SongItem";

export const metadata: Metadata = {
  title: "Songs — Відчуття.Тиші",
};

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

export default async function Page() {
  const albums = await getAlbums();

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-3 py-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold">Songs</h1>
        <p>Відчуття.Тиші — Sense.Of.Silence</p>
      </div>
      {albums.length === 0 ? (
        <p className="text-muted-foreground">
          No songs yet. Run the seed after `npx prisma db push`.
        </p>
      ) : (
        <div className="space-y-8">
          {albums.map((album) => (
            <section key={album.id} className="space-y-3">
              <h2 className="text-2xl font-bold">{album.title}</h2>
              <div className="flex w-full grid-cols-2 flex-col gap-3 sm:grid md:grid-cols-3 lg:grid-cols-4">
                {album.songs.map((song) => (
                  <SongItem key={song.id} song={song} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
