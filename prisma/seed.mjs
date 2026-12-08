import "dotenv/config";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL must be set to seed the sensilence database.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const rawData = await readFile("data/songs.json", "utf8");
  const { albums } = JSON.parse(rawData);

  await prisma.$transaction(async (transaction) => {
    for (const albumData of albums) {
      const album = await transaction.album.upsert({
        where: { slug: albumData.slug },
        create: {
          slug: albumData.slug,
          category: albumData.category,
          title: albumData.title,
          band: albumData.band,
          coverUrl: albumData.coverUrl,
          sortOrder: albumData.sortOrder,
        },
        update: {
          category: albumData.category,
          title: albumData.title,
          band: albumData.band,
          coverUrl: albumData.coverUrl,
          sortOrder: albumData.sortOrder,
        },
      });

      for (const songData of albumData.songs) {
        const song = {
          title: songData.title,
          trackNumber: songData.trackNumber,
          audioUrl: songData.audioUrl,
          karaokeAudioUrl: songData.karaokeAudioUrl,
          coverUrl: songData.coverUrl,
          band: albumData.band,
          lyrics: songData.lyrics,
        };

        await transaction.song.upsert({
          where: {
            albumId_trackNumber: {
              albumId: album.id,
              trackNumber: songData.trackNumber,
            },
          },
          create: {
            ...song,
            albumId: album.id,
          },
          update: song,
        });
      }
    }
  });

  const [albumCount, songCount, songWithLyricsCount] = await Promise.all([
    prisma.album.count(),
    prisma.song.count(),
    prisma.song.count({ where: { lyrics: { not: null } } }),
  ]);

  console.log(`Successfully seeded ${albumCount} albums and ${songCount} songs (${songWithLyricsCount} with lyrics) from data/songs.json.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
