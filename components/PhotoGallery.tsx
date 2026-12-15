"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import type { Locale } from "@/lib/i18n";

type PhotoGalleryProps = {
  lang: Locale;
  title: string;
};

const getPhotos = (lang: Locale) => [
  {
    src: "/images/band/vt.jpg",
    alt: "Відчуття.Тиші — vt",
    caption: lang === "uk" ? "Офіційне фото гурту" : "Official band photo",
  },
  {
    src: "/images/band/band-live-outside.jpg",
    alt: "Відчуття.Тиші — Band live outside",
    caption: lang === "uk" ? "Виступ під відкритим небом" : "Outdoor live performance",
  },
  {
    src: "/images/band/band-studio-dark.jpg",
    alt: "Відчуття.Тиші — Band in dark studio",
    caption: lang === "uk" ? "Студійна фотосесія" : "Dark studio photoshoot",
  },
  {
    src: "/images/band/band-walking-forest.jpg",
    alt: "Відчуття.Тиші — Band walking in forest",
    caption: lang === "uk" ? "Прогулянка у лісі" : "Walking in the forest",
  },
  {
    src: "/images/band/dima-vt.jpg",
    alt: "Відчуття.Тиші — Dima vt",
    caption: lang === "uk" ? "Дмитро Турський (клавішні)" : "Dmytro Turskyi (keyboards)",
  },
  {
    src: "/images/band/live.jpg",
    alt: "Відчуття.Тиші — Live performance",
    caption: lang === "uk" ? "Концертний виступ" : "Live concert performance",
  },
  {
    src: "/images/band/live-keys-blue.jpg",
    alt: "Відчуття.Тиші — Live keys blue lighting",
    caption: lang === "uk" ? "Клавішні наживо у синьому світлі" : "Live keyboards under blue lights",
  },
  {
    src: "/images/band/shooting.jpg",
    alt: "Відчуття.Тиші — Photoshoot",
    caption: lang === "uk" ? "Зйомки кліпу та фотосесія" : "Music video shoot & photoshoot",
  },
  {
    src: "/images/band/band-lineup-outside.jpg",
    alt: "Відчуття.Тиші — Band lineup outside",
    caption: lang === "uk" ? "Склад гурту на природі" : "Band lineup outdoors",
  },
];

export default function PhotoGallery({ lang, title }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeDeckIndex, setActiveDeckIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const photos = getPhotos(lang);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const prevPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + photos.length) % photos.length : null
    );
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : null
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

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 sm:space-y-8">
      {/* Gallery Header */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/60">
            <Camera className="size-4 text-white/80" />
            <span>{lang === "uk" ? "Фотоархів" : "Photo Archive"}</span>
          </div>
          <h2
            id="photos-title"
            className="text-3xl font-extrabold tracking-wider uppercase text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
        </div>

        <p className="max-w-xs text-sm text-white/60">
          {lang === "uk"
            ? "Натисніть на фото для перегляду у повному розмірі."
            : "Click any photo to view in full size."}
        </p>
      </div>

      {/* MOBILE VIEW: Interactive Deck of Cards Stack (< 640px) */}
      <div className="flex sm:hidden flex-col items-center w-full py-4 space-y-6">
        <div className="relative w-full max-w-[320px] aspect-[3/4] flex items-center justify-center">
          {photos.map((photo, index) => {
            const total = photos.length;
            const rawOffset = index - activeDeckIndex;
            const offset = ((rawOffset % total) + total) % total;

            if (offset > 3) return null;

            const isTop = offset === 0;
            const rotations = [0, 5, -5, 8];
            const rotation = rotations[offset] || 0;
            const translateY = offset * 14;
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
                    ? "ring-2 ring-white/30 shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
                    : "opacity-90"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-black flex items-center justify-center">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={1000}
                    className="h-full w-full object-contain"
                  />
                  {isTop && (
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex items-center justify-between">
                      <span className="text-xs font-semibold text-white/90 truncate max-w-[190px]">
                        {photo.caption}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-white bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-md shrink-0">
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
        <div className="flex items-center justify-between w-full max-w-[320px] px-2 pt-2">
          <button
            onClick={() =>
              setActiveDeckIndex((prev) => (prev - 1 + photos.length) % photos.length)
            }
            className="rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition-all hover:bg-white/25 active:scale-95"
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
            className="rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition-all hover:bg-white/25 active:scale-95"
            aria-label={lang === "uk" ? "Наступне фото" : "Next photo"}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* DESKTOP VIEW: Full Masonry Grid Layout (>= 640px) */}
      <div className="hidden sm:block columns-2 lg:columns-3 gap-5 space-y-5">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            onClick={() => openLightbox(index)}
            className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/80 p-2.5 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.12)]"
          >
            <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-black">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-xs font-medium tracking-wide text-white/95 backdrop-blur-md">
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
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/98 p-4 sm:p-6 backdrop-blur-2xl text-white select-none"
            onClick={closeLightbox}
          >
            {/* Top Control Bar */}
            <div
              className="w-full flex items-center justify-between gap-4 z-[10000] px-2 py-2 sm:px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-white/80 uppercase">
                  {title}
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs sm:text-sm font-medium text-white/70">
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-2xl transition-all hover:bg-white/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={lang === "uk" ? "Закрити фото" : "Close photo modal"}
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
              className="fixed left-3 sm:left-8 top-1/2 z-[10000] -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3 text-white shadow-2xl transition-all hover:bg-white/20 hover:scale-110 focus:outline-none"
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
              className="fixed right-3 sm:right-8 top-1/2 z-[10000] -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3 text-white shadow-2xl transition-all hover:bg-white/20 hover:scale-110 focus:outline-none"
              aria-label={lang === "uk" ? "Наступне фото" : "Next photo"}
            >
              <ChevronRight className="size-6" />
            </button>

            {/* Center Image Viewport */}
            <div
              className="relative my-auto flex flex-col items-center justify-center max-h-[82vh] max-w-[92vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-black p-2 shadow-2xl max-h-[75vh] max-w-[88vw]">
                <Image
                  src={photos[selectedIndex].src}
                  alt={photos[selectedIndex].alt}
                  width={1600}
                  height={1200}
                  className="h-auto max-h-[70vh] w-auto max-w-[85vw] object-contain rounded-xl"
                  priority
                />
              </div>
              <div className="mt-3 text-center text-xs sm:text-sm font-medium text-white/80 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
                {photos[selectedIndex].caption}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
