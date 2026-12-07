import { NextResponse } from "next/server";

export async function GET() {
  const bands = [
    {
      id: "SENSE_OF_SILENCE",
      name: "SENSE_OF_SILENCE",
      displayName: "«Відчуття.Тиші»",
    },
    {
      id: "ZIGMUND_AFRAID",
      name: "ZIGMUND_AFRAID",
      displayName: "Zigmund Afraid",
    },
  ];
  return NextResponse.json(bands);
}
