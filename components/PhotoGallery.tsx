"use client";

import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

const PHOTOS = [
  {
    src: "/images/band/vt.jpg",
    alt: "Відчуття.Тиші — vt",
    caption: "Офіційне фото гурту",
  },
  {
    src: "/images/band/band-live-outside.jpg",
    alt: "Відчуття.Тиші — Band live outside",
    caption: "Виступ під відкритим небом",
  },
  {
    src: "/images/band/band-studio-dark.jpg",
    alt: "Відчуття.Тиші — Band in dark studio",
    caption: "Студійна фотосесія",
  },
  {
    src: "/images/band/band-walking-forest.jpg",
    alt: "Відчуття.Тиші — Band walking in forest",
    caption: "Прогулянка у лісі",
  },
  {
    src: "/images/band/dima-vt.jpg",
    alt: "Відчуття.Тиші — Dima vt",
    caption: "Дмитро Турський (клавішні)",
  },
  {
    src: "/images/band/live.jpg",
    alt: "Відчуття.Тиші — Live performance",
    caption: "Концертний виступ",
  },
  {
    src: "/images/band/live-keys-blue.jpg",
    alt: "Відчуття.Тиші — Live keys blue lighting",
    caption: "Клавішні наживо у синьому світлі",
  },
  {
    src: "/images/band/shooting.jpg",
    alt: "Відчуття.Тиші — Photoshoot",
    caption: "Зйомки кліпу та фотосесія",
  },
  {
    src: "/images/band/band-lineup-outside.jpg",
    alt: "Відчуття.Тиші — Band lineup outside",
    caption: "Склад гурту на природі",
  },
];

type PhotoGalleryProps = {
  title: string;
};

export default function PhotoGallery({ title }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const prevPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + PHOTOS.length) % PHOTOS.length : null
    );
  }, []);

  const nextPhoto = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % PHOTOS.length : null
    );
  }, []);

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
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/60">
            <Camera className="size-4 text-white/80" />
            <span>Фотоархів</span>
          </div>
          <h2
            id="photos-title"
            className="text-3xl font-extrabold tracking-wider uppercase text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
        </div>
        <p className="max-w-xs text-sm text-white/60">
          Натисніть на фото для перегляду у повному розмірі.
        </p>
      </div>

      {/* Creative Masonry Grid Layout displaying ALL photos with original aspect ratios */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {PHOTOS.map((photo, index) => (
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
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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

      {/* Full-screen Lightbox Modal via Portal to cover navbar and escape stacking context */}
      {selectedIndex !== null &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/98 p-4 sm:p-6 backdrop-blur-2xl text-white select-none"
            onClick={closeLightbox}
          >
            {/* Top Control Bar with clear Close Button */}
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
                  {selectedIndex + 1} / {PHOTOS.length}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-2xl transition-all hover:bg-white/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Close photo modal"
              >
                <span>Закрити</span>
                <X className="size-4 sm:size-5" />
              </button>
            </div>

            {/* Left / Previous arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="fixed left-4 top-1/2 z-[10000] -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3.5 text-white shadow-2xl transition-all hover:bg-white/20 hover:scale-110 focus:outline-none sm:left-8"
              aria-label="Previous photo"
            >
              <ChevronLeft className="size-6" />
            </button>

            {/* Right / Next arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="fixed right-4 top-1/2 z-[10000] -translate-y-1/2 rounded-full border border-white/25 bg-black/80 p-3.5 text-white shadow-2xl transition-all hover:bg-white/20 hover:scale-110 focus:outline-none sm:right-8"
              aria-label="Next photo"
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
                  src={PHOTOS[selectedIndex].src}
                  alt={PHOTOS[selectedIndex].alt}
                  width={1600}
                  height={1200}
                  className="h-auto max-h-[70vh] w-auto max-w-[85vw] object-contain rounded-xl"
                  priority
                />
              </div>
              <div className="mt-3 text-center text-xs sm:text-sm font-medium text-white/80 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
                {PHOTOS[selectedIndex].caption}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
