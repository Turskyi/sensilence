"use client";

import { useEffect, useState, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import type { Locale } from "@/lib/i18n";

type PhotoGalleryProps = {
  lang: Locale;
  title?: string;
};

const emptySubscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot);
}

const getPhotos = (lang: Locale) => [
  {
    src: "/images/band/vt.jpg",
    alt: "Відчуття.Тиші - vt",
    caption: lang === "uk" ? "Фото гурту" : "Band photo",
  },
  {
    src: "/images/band/band-live-outside.jpg",
    alt: "Відчуття.Тиші - Band live outside",
    caption:
      lang === "uk" ? "Виступ під відкритим небом" : "Outdoor live performance",
  },
  {
    src: "/images/band/band-studio-dark.jpg",
    alt: "Відчуття.Тиші - Band in dark studio",
    caption: lang === "uk" ? "Студійна фотосесія" : "Dark studio photoshoot",
  },
  {
    src: "/images/band/band-walking-forest.jpg",
    alt: "Відчуття.Тиші - Band walking in forest",
    caption: lang === "uk" ? "Прогулянка у лісі" : "Walking in the forest",
  },
  {
    src: "/images/band/dima-vt.jpg",
    alt: "Відчуття.Тиші - Dima vt",
    caption:
      lang === "uk"
        ? "Дмитро Турський (клавішні)"
        : "Dmytro Turskyi (keyboards)",
  },
  {
    src: "/images/band/live.jpg",
    alt: "Відчуття.Тиші - Live performance",
    caption: lang === "uk" ? "Концертний виступ" : "Live concert performance",
  },
  {
    src: "/images/band/live-keys-blue.jpg",
    alt: "Відчуття.Тиші - Live keys blue lighting",
    caption:
      lang === "uk"
        ? "Клавішні наживо у синьому світлі"
        : "Live keyboards under blue lights",
  },
  {
    src: "/images/band/shooting.jpg",
    alt: "Відчуття.Тиші - Photoshoot",
    caption:
      lang === "uk"
        ? "Зйомки кліпу та фотосесія"
        : "Music video shoot & photoshoot",
  },
  {
    src: "/images/band/band-lineup-outside.jpg",
    alt: "Відчуття.Тиші - Band lineup outside",
    caption: lang === "uk" ? "Склад гурту на природі" : "Band lineup outdoors",
  },
];

export default function PhotoGallery({ lang }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeDeckIndex, setActiveDeckIndex] = useState(0);
  const mounted = useIsMounted();

  const photos = getPhotos(lang);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const prevPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + photos.length) % photos.length : null,
    );
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : null,
    );
  }, [photos.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, prevPhoto, nextPhoto]);

  const archiveTitle = lang === "uk" ? "Фотоархів" : "Photo Archive";

  return (
    <div className="mx-auto w-full max-w-7xl space-y-4 sm:space-y-6 pb-12 sm:pb-16 lg:pb-20">
      {/* Gallery Header */}
      <div className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="photos-title"
          className="flex items-center gap-2.5 text-2xl font-extrabold tracking-wider text-white uppercase sm:text-3xl"
        >
          <Camera className="size-6 shrink-0 text-white/80" />
          <span>{archiveTitle}</span>
        </h2>

        <p className="max-w-xs text-xs text-white/60 sm:text-sm">
          {lang === "uk"
            ? "Натисніть на фото для перегляду у повному розмірі."
            : "Click any photo to view in full size."}
        </p>
      </div>

      {/* MOBILE VIEW: Interactive Deck of Cards Stack (< 640px) */}
      <div className="flex w-full flex-col items-center space-y-3 py-1 sm:hidden">
        <div className="relative flex aspect-3/4 w-full max-w-65 items-center justify-center">
          {photos.map((photo, index) => {
            const total = photos.length;
            const rawOffset = index - activeDeckIndex;
            const offset = ((rawOffset % total) + total) % total;

            if (offset > 3) return null;

            const isTop = offset === 0;
            const rotations = [0, 5, -5, 8];
            const rotation = rotations[offset] || 0;
            const translateY = offset * 12;
            const scale = 1 - offset * 0.04;
            const zIndex = total - offset;

            return (
              <div
                key={photo.src}
                onClick={() => {
                  if (isTop) {
                    openLightbox(index);
                  } else {
                    setActiveDeckIndex(index);
                  }
                }}
                style={{
                  zIndex,
                  transform: `translateY(${translateY}px) rotate(${rotation}deg) scale(${scale})`,
                }}
                className={`absolute inset-0 cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-zinc-950 p-2 shadow-2xl transition-all duration-500 ease-out ${
                  isTop
                    ? "shadow-[0_10px_35px_rgba(0,0,0,0.8)] ring-2 ring-white/30"
                    : "opacity-90"
                }`}
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-black">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={1000}
                    className="h-full w-full object-contain"
                  />
                  {isTop && (
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/95 via-black/60 to-transparent p-3">
                      <span className="max-w-45 truncate text-xs font-semibold text-white/90">
                        {photo.caption}
                      </span>
                      <span className="shrink-0 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md">
                        {lang === "uk" ? "Відкрити" : "View"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Deck Controls */}
        <div className="flex w-full max-w-65 items-center justify-between px-2 pt-1">
          <button
            onClick={() =>
              setActiveDeckIndex(
                (prev) => (prev - 1 + photos.length) % photos.length,
              )
            }
            className="rounded-full border border-white/25 bg-white/10 p-2 text-white transition-all hover:bg-white/25 active:scale-95"
            aria-label={lang === "uk" ? "Попереднє фото" : "Previous photo"}
          >
            <ChevronLeft className="size-5" />
          </button>

          <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">
            {activeDeckIndex + 1} / {photos.length}
          </span>

          <button
            onClick={() =>
              setActiveDeckIndex((prev) => (prev + 1) % photos.length)
            }
            className="rounded-full border border-white/25 bg-white/10 p-2 text-white transition-all hover:bg-white/25 active:scale-95"
            aria-label={lang === "uk" ? "Наступне фото" : "Next photo"}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* DESKTOP VIEW: 3x3 Grid Layout (>= 640px) */}
      <div className="hidden grid-cols-3 gap-3.5 sm:grid sm:gap-4 lg:gap-5">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            onClick={() => openLightbox(index)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/80 p-2 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)]"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-black">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="max-w-full truncate rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/95 backdrop-blur-md">
                  {photo.caption}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full-screen Lightbox Modal via Portal */}
      {selectedIndex !== null &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-9999 flex flex-col items-center justify-between bg-black/98 p-4 text-white backdrop-blur-2xl select-none sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Control Bar */}
            <div
              className="z-10000 flex w-full items-center justify-between gap-4 px-2 py-2 sm:px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-wider text-white/80 uppercase sm:text-sm">
                  {archiveTitle}
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-2xl transition-all hover:scale-105 hover:bg-white/25 focus:ring-2 focus:ring-white focus:outline-none sm:text-sm"
                aria-label={
                  lang === "uk" ? "Закрити фото" : "Close photo modal"
                }
              >
                <span>{lang === "uk" ? "Закрити" : "Close"}</span>
                <X className="size-4 sm:size-5" />
              </button>
            </div>

            {/* Left / Previous arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="fixed top-1/2 left-3 z-10000 -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3 text-white shadow-2xl transition-all hover:scale-110 hover:bg-white/20 focus:outline-none sm:left-8"
              aria-label={lang === "uk" ? "Попереднє фото" : "Previous photo"}
            >
              <ChevronLeft className="size-6" />
            </button>

            {/* Right / Next arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="fixed top-1/2 right-3 z-10000 -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3 text-white shadow-2xl transition-all hover:scale-110 hover:bg-white/20 focus:outline-none sm:right-8"
              aria-label={lang === "uk" ? "Наступне фото" : "Next photo"}
            >
              <ChevronRight className="size-6" />
            </button>

            {/* Center Image Viewport */}
            <div
              className="relative my-auto flex max-h-[82vh] max-w-[92vw] flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[75vh] max-w-[88vw] overflow-hidden rounded-2xl border border-white/20 bg-black p-2 shadow-2xl">
                <Image
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].alt}
                  width={1600}
                  height={1200}
                  className="h-auto max-h-[70vh] w-auto max-w-[85vw] rounded-xl object-contain"
                  priority
                />
              </div>
              <div className="mt-3 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-center text-xs font-medium text-white/80 backdrop-blur-md sm:text-sm">
                {photos[selectedIndex].caption}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
