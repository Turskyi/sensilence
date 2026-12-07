import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const band = searchParams.get("band");
    const query = searchParams.get("q");

    const where: any = {};
    if (band) {
      where.band = band;
    }
    if (query) {
      where.OR = [
        { title: { contains: query, mode: "insensitive" } },
        { lyrics: { contains: query, mode: "insensitive" } },
      ];
    }

    const songs = await prisma.song.findMany({
      where,
      orderBy: [{ album: { sortOrder: "asc" } }, { trackNumber: "asc" }],
      include: {
        album: {
          select: {
            id: true,
            title: true,
            slug: true,
            coverUrl: true,
          },
        },
      },
    });

    return NextResponse.json(songs);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch songs" }, { status: 500 });
  }
}
