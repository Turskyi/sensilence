"use client";

import { Button } from "@/components/ui/button";
import type { Song } from "@prisma/client";
import { Mic, Music, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

type SongItemProps = {
  song: Song;
};

export default function SongItem({ song }: SongItemProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState<"original" | "karaoke">("original");
  const [isLyricsExpanded, setIsLyricsExpanded] = useState(false);

  const currentAudioUrl =
    activeTrack === "karaoke" && song.karaokeAudioUrl
      ? song.karaokeAudioUrl
      : song.audioUrl;

  const togglePlay = async () => {
    if (!currentAudioUrl) return;
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await audio.play();
      setIsPlaying(true);
    }
  };

  const switchTrack = (mode: "original" | "karaoke") => {
    if (mode === activeTrack) return;
    const audio = audioRef.current;
    if (audio && isPlaying) {
      audio.pause();
      setIsPlaying(false);
    }
    setActiveTrack(mode);
  };

  const hasBothTracks = Boolean(song.audioUrl && song.karaokeAudioUrl);
  const hasLyrics = Boolean(song.lyrics?.trim());

  return (
    <div className="group relative space-y-2.5 rounded-lg border p-3">
      {song.coverUrl ? (
        <Image
          src={song.coverUrl}
          alt={song.title}
          width={400}
          height={400}
          className="aspect-square w-full rounded-md object-cover"
        />
      ) : (
        <div className="bg-muted flex aspect-square w-full items-center justify-center rounded-md text-4xl font-bold">
          {song.trackNumber}
        </div>
      )}

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-1">
          <p className="leading-tight font-medium">{song.title}</p>
          {song.karaokeAudioUrl && (
            <span
              title="Karaoke version available"
              className="bg-primary/10 text-primary flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
            >
              <Mic className="size-3" /> Karaoke
            </span>
          )}
        </div>
        <p className="text-muted-foreground text-sm">Track {song.trackNumber}</p>
      </div>

      {hasBothTracks && (
        <div className="grid grid-cols-2 gap-1 rounded-md bg-muted/60 p-1">
          <button
            type="button"
            onClick={() => switchTrack("original")}
            className={`flex items-center justify-center gap-1 rounded py-1 text-xs font-medium transition-colors ${
              activeTrack === "original"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Music className="size-3" /> Original
          </button>
          <button
            type="button"
            onClick={() => switchTrack("karaoke")}
            className={`flex items-center justify-center gap-1 rounded py-1 text-xs font-medium transition-colors ${
              activeTrack === "karaoke"
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Mic className="size-3" /> Karaoke
          </button>
        </div>
      )}

      {currentAudioUrl ? (
        <>
          <audio
            key={currentAudioUrl}
            ref={audioRef}
            src={currentAudioUrl}
            preload="none"
            onEnded={() => setIsPlaying(false)}
          />
          <Button
            size="sm"
            variant={activeTrack === "karaoke" ? "default" : "outline"}
            onClick={togglePlay}
            className="w-full"
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 size-4" /> Pause {activeTrack === "karaoke" ? "(Karaoke)" : ""}
              </>
            ) : (
              <>
                <Play className="mr-2 size-4" /> Play {activeTrack === "karaoke" ? "(Karaoke)" : ""}
              </>
            )}
          </Button>
        </>
      ) : (
        <p className="text-muted-foreground text-sm">No audio available</p>
      )}

      {hasLyrics && (
        <div className="space-y-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            aria-expanded={isLyricsExpanded}
            aria-controls={`lyrics-${song.id}`}
            onClick={() => setIsLyricsExpanded((expanded) => !expanded)}
            className="w-full"
          >
            {isLyricsExpanded ? "Hide lyrics / Сховати текст" : "Lyrics / Текст"}
          </Button>
          {isLyricsExpanded && (
            <pre
              id={`lyrics-${song.id}`}
              className="bg-muted/50 whitespace-pre-wrap break-words rounded-md p-3 font-sans text-sm leading-relaxed"
            >{song.lyrics}</pre>
          )}
        </div>
      )}
    </div>
  );
}
