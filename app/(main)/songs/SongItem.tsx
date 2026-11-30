"use client";

import { Button } from "@/components/ui/button";
import type { Song } from "@prisma/client";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

type SongItemProps = {
  song: Song;
};

export default function SongItem({ song }: SongItemProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = async () => {
    if (!song.audioUrl) return;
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

  return (
    <div className="group relative space-y-2 rounded-lg border p-3">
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
        <p className="leading-tight font-medium">{song.title}</p>
        <p className="text-muted-foreground text-sm">
          Track {song.trackNumber}
        </p>
      </div>

      {song.audioUrl ? (
        <>
          <audio
            ref={audioRef}
            src={song.audioUrl}
            preload="none"
            onEnded={() => setIsPlaying(false)}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={togglePlay}
            className="w-full"
          >
            {isPlaying ? (
              <>
                <Pause className="mr-2 size-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 size-4" /> Play
              </>
            )}
          </Button>
        </>
      ) : (
        <p className="text-muted-foreground text-sm">No audio yet</p>
      )}
    </div>
  );
}
