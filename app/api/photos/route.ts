import { NextResponse } from "next/server";

export async function GET() {
  const photos = [
    {
      url: "/images/band/vt.jpg",
      captionUk: "Фото гурту",
      captionEn: "Band photo",
      alt: "Відчуття.Тиші - vt"
    },
    {
      url: "/images/band/band-live-outside.jpg",
      captionUk: "Виступ під відкритим небом",
      captionEn: "Outdoor live performance",
      alt: "Відчуття.Тиші - Band live outside"
    },
    {
      url: "/images/band/band-studio-dark.jpg",
      captionUk: "Студійна фотосесія",
      captionEn: "Dark studio photoshoot",
      alt: "Відчуття.Тиші - Band in dark studio"
    },
    {
      url: "/images/band/band-walking-forest.jpg",
      captionUk: "Прогулянка у лісі",
      captionEn: "Walking in the forest",
      alt: "Відчуття.Тиші - Band walking in forest"
    },
    {
      url: "/images/band/dima-vt.jpg",
      captionUk: "Дмитро Турський (клавішні)",
      captionEn: "Dmytro Turskyi (keyboards)",
      alt: "Відчуття.Тиші - Dima vt"
    },
    {
      url: "/images/band/live.jpg",
      captionUk: "Концертний виступ",
      captionEn: "Live concert performance",
      alt: "Відчуття.Тиші - Live performance"
    },
    {
      url: "/images/band/live-keys-blue.jpg",
      captionUk: "Клавішні наживо у синьому світлі",
      captionEn: "Live keyboards under blue lights",
      alt: "Відчуття.Тиші - Live keys blue lighting"
    },
    {
      url: "/images/band/shooting.jpg",
      captionUk: "Зйомки кліпу та фотосесія",
      captionEn: "Music video shoot & photoshoot",
      alt: "Відчуття.Тиші - Photoshoot"
    },
    {
      url: "/images/band/band-lineup-outside.jpg",
      captionUk: "Склад гурту на природі",
      captionEn: "Band lineup outdoors",
      alt: "Відчуття.Тиші - Band lineup outside"
    }
  ];

  return NextResponse.json(photos);
}
