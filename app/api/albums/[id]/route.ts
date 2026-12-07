import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const album = await prisma.album.findFirst({
      where: {
        OR: [{ id: id }, { slug: id }],
      },
      include: {
        songs: {
          orderBy: { trackNumber: "asc" },
        },
      },
    });

    if (!album) {
      return NextResponse.json({ error: "Album not found" }, { status: 404 });
    }

    return NextResponse.json(album);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch album" }, { status: 500 });
  }
}
