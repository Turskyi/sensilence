import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const albums = await prisma.album.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { songs: true },
        },
      },
    });

    const result = albums.map((album) => ({
      id: album.id,
      slug: album.slug,
      category: album.category,
      title: album.title,
      band: album.band,
      coverUrl: album.coverUrl,
      description: album.description,
      sortOrder: album.sortOrder,
      songsCount: album._count.songs,
      createdAt: album.createdAt,
      updatedAt: album.updatedAt,
    }));

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch albums" }, { status: 500 });
  }
}
