"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Maximize2, Play, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type VideoPlayerCardProps = {
  videoId: string;
  title: string;
  isPlaying: boolean;
  onPlay: () => void;
};

export default function VideoPlayerCard({
  videoId,
  title,
  isPlaying,
  onPlay,
}: VideoPlayerCardProps) {
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-black">
      {isPlaying ? (
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={title}
            loading="lazy"
            className="aspect-video w-full border-0 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Play ${title}`}
          className="group/btn relative block aspect-video w-full overflow-hidden bg-black text-left transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black cursor-pointer"
        >
          <Image
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover/btn:scale-105"
          />
          <div className="absolute inset-0 bg-black/35 transition-colors group-hover/btn:bg-black/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover/btn:scale-110">
              <Play className="size-6 fill-current ml-0.5" />
            </div>
          </div>
        </button>
      )}

      <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-black/90 border-t border-white/10">
        <span className="truncate text-sm font-medium text-white">{title}</span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => {
            if (!isPlaying) onPlay();
            setIsFullscreenOpen(true);
          }}
          className="shrink-0 h-7 px-2.5 text-xs"
        >
          <Maximize2 className="size-3.5 mr-1.5" /> Full screen
        </Button>
      </div>

      {/* Fullscreen Dialog Modal */}
      <Dialog open={isFullscreenOpen} onOpenChange={setIsFullscreenOpen}>
        <DialogContent
          showCloseButton={false}
          className="h-dvh w-screen max-w-none overflow-hidden rounded-none border-0 p-0 sm:max-w-none bg-black"
          style={{
            top: 0,
            left: 0,
            width: "100vw",
            height: "100dvh",
            maxWidth: "none",
            transform: "none",
            translate: "none",
            display: "flex",
            flexDirection: "column",
            gap: 0,
            padding: 0,
          }}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 px-6 pb-4 bg-black"
            style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
          >
            <DialogTitle className="truncate text-lg font-semibold text-white">
              {title}
            </DialogTitle>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close full screen"
              onClick={() => setIsFullscreenOpen(false)}
              className="text-white hover:bg-white/20"
            >
              <X className="size-5" />
            </Button>
          </div>

          <div className="relative flex flex-1 items-center justify-center bg-black p-4">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
              title={title}
              loading="lazy"
              className="aspect-video w-full max-h-[85dvh] max-w-5xl rounded-xl border-0 bg-black shadow-2xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
