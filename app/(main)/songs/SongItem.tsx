"use client";

import { Button } from "@/components/ui/button";
import type { Song } from "@prisma/client";
import { Maximize2, Mic, Minus, Music, Pause, Play, Plus, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";

type SongItemProps = {
  song: Song;
};

const MIN_LYRICS_FONT_SIZE = 16;
const MAX_LYRICS_FONT_SIZE = 36;
const LYRICS_FONT_SIZE_STEP = 2;

function formatTime(seconds: number) {
  const totalSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

export default function SongItem({ song }: SongItemProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState<"original" | "karaoke">("original");
  const [isLyricsExpanded, setIsLyricsExpanded] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [lyricsFontSize, setLyricsFontSize] = useState(22);
  const [lyricsView, setLyricsView] = useState<"text" | "image">("text");
  const [playbackPosition, setPlaybackPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const pendingTrackSwitchRef = useRef<{
    position: number;
    resumePlayback: boolean;
  } | null>(null);

  const currentAudioUrl =
    activeTrack === "karaoke" && song.karaokeAudioUrl
      ? song.karaokeAudioUrl
      : song.audioUrl;

  useEffect(() => {
    if (pendingTrackSwitchRef.current) {
      audioRef.current?.load();
    }
  }, [currentAudioUrl]);

  useEffect(() => {
    const syncFullscreenFromUrl = () => {
      setIsFullscreenOpen(
        new URLSearchParams(window.location.search).get("song") === song.id,
      );
    };

    syncFullscreenFromUrl();
    window.addEventListener("popstate", syncFullscreenFromUrl);
    return () => window.removeEventListener("popstate", syncFullscreenFromUrl);
  }, [song.id]);

  const openFullscreen = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("song", song.id);
    window.history.pushState(
      {
        ...(window.history.state ?? {}),
        sensilenceFullscreenSongId: song.id,
      },
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    setIsFullscreenOpen(true);
  };

  const closeFullscreen = () => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("song") !== song.id) {
      setIsFullscreenOpen(false);
      return;
    }

    if (window.history.state?.sensilenceFullscreenSongId === song.id) {
      window.history.back();
      return;
    }

    url.searchParams.delete("song");
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    setIsFullscreenOpen(false);
  };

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
    const pendingSwitch = pendingTrackSwitchRef.current;
    const position =
      pendingSwitch?.position ?? audio?.currentTime ?? playbackPosition;
    const wasPlaying =
      pendingSwitch?.resumePlayback ?? (audio ? !audio.paused && !audio.ended : isPlaying);

    pendingTrackSwitchRef.current = {
      position,
      resumePlayback: wasPlaying || mode === "karaoke",
    };
    audio?.pause();
    setIsPlaying(false);
    setPlaybackPosition(position);
    setDuration(0);
    setActiveTrack(mode);
  };

  const seekTo = (position: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    const nextPosition = Math.min(Math.max(position, 0), audio.duration);
    audio.currentTime = nextPosition;
    setPlaybackPosition(nextPosition);
  };

  const hasBothTracks = Boolean(song.audioUrl && song.karaokeAudioUrl);
  const hasLyrics = Boolean(song.lyrics?.trim());
  const hasZombiLyricsImage =
    song.title === "Зомбі" || song.title === "Зомбі (instrumental)";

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
            onLoadedMetadata={(event) => {
              const audio = event.currentTarget;
              if (audio !== audioRef.current) return;

              const audioDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
              setDuration(audioDuration);
              const pendingSwitch = pendingTrackSwitchRef.current;
              if (!pendingSwitch) {
                setPlaybackPosition(audio.currentTime);
                return;
              }

              const nextPosition =
                audioDuration > 0
                  ? Math.min(pendingSwitch.position, audioDuration)
                  : pendingSwitch.position;
              audio.currentTime = nextPosition;
              setPlaybackPosition(nextPosition);
              pendingTrackSwitchRef.current = null;

              if (pendingSwitch.resumePlayback) {
                void audio.play()
                  .then(() => setIsPlaying(true))
                  .catch(() => {
                    setIsPlaying(false);
                    toast.error("Unable to resume playback after switching tracks.");
                  });
              }
            }}
            onDurationChange={(event) => {
              const audioDuration = event.currentTarget.duration;
              setDuration(Number.isFinite(audioDuration) ? audioDuration : 0);
            }}
            onTimeUpdate={(event) => setPlaybackPosition(event.currentTarget.currentTime)}
            onEnded={(event) => {
              setIsPlaying(false);
              setPlaybackPosition(event.currentTarget.currentTime);
            }}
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
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-expanded={isLyricsExpanded}
              aria-controls={`lyrics-${song.id}`}
              onClick={() => setIsLyricsExpanded((expanded) => !expanded)}
            >
              {isLyricsExpanded ? "Hide lyrics / Сховати текст" : "Lyrics / Текст"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label="Open full-screen lyrics"
              onClick={openFullscreen}
            >
              <Maximize2 className="size-4" /> Full screen
            </Button>
          </div>
          {isLyricsExpanded && (
            <pre
              id={`lyrics-${song.id}`}
              className="bg-muted/50 whitespace-pre-wrap break-words rounded-md p-3 font-sans text-sm leading-relaxed"
            >{song.lyrics}</pre>
          )}
          <Dialog
            open={isFullscreenOpen}
            onOpenChange={(open) => {
              if (open) openFullscreen();
              else closeFullscreen();
            }}
          >
            <DialogContent
              showCloseButton={false}
              className="h-dvh w-screen max-w-none overflow-hidden rounded-none border-0 p-0 sm:max-w-none"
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
                className="flex items-start justify-between gap-4 border-b px-4 pb-3"
                style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
              >
                <div className="min-w-0 space-y-1">
                  <DialogTitle className="truncate text-lg font-semibold">
                    {song.title}
                  </DialogTitle>
                  <p className="text-muted-foreground text-sm">
                    Track {song.trackNumber}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Close full-screen lyrics"
                  onClick={closeFullscreen}
                >
                  <X className="size-5" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                {hasBothTracks && (
                  <div className="flex gap-2" role="group" aria-label="Audio version">
                    <Button
                      type="button"
                      size="sm"
                      variant={activeTrack === "original" ? "secondary" : "outline"}
                      aria-pressed={activeTrack === "original"}
                      onClick={() => switchTrack("original")}
                    >
                      <Music className="size-4" /> Original
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={activeTrack === "karaoke" ? "secondary" : "outline"}
                      aria-pressed={activeTrack === "karaoke"}
                      onClick={() => switchTrack("karaoke")}
                    >
                      <Mic className="size-4" /> Karaoke
                    </Button>
                  </div>
                )}
                {hasZombiLyricsImage && (
                  <div className="flex gap-2" role="group" aria-label="Lyrics display">
                    <Button
                      type="button"
                      size="sm"
                      variant={lyricsView === "text" ? "secondary" : "outline"}
                      aria-pressed={lyricsView === "text"}
                      onClick={() => setLyricsView("text")}
                    >
                      Text
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={lyricsView === "image" ? "secondary" : "outline"}
                      aria-pressed={lyricsView === "image"}
                      onClick={() => setLyricsView("image")}
                    >
                      Image
                    </Button>
                  </div>
                )}
                {lyricsView === "text" && (
                  <div className="flex items-center gap-2" role="group" aria-label="Lyrics font size">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      aria-label="Decrease lyrics font size"
                      disabled={lyricsFontSize <= MIN_LYRICS_FONT_SIZE}
                      onClick={() =>
                        setLyricsFontSize((size) =>
                          Math.max(MIN_LYRICS_FONT_SIZE, size - LYRICS_FONT_SIZE_STEP),
                        )
                      }
                    >
                      <Minus className="size-4" />
                    </Button>
                    <span className="text-muted-foreground min-w-12 text-center text-sm tabular-nums">
                      {lyricsFontSize}px
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      aria-label="Increase lyrics font size"
                      disabled={lyricsFontSize >= MAX_LYRICS_FONT_SIZE}
                      onClick={() =>
                        setLyricsFontSize((size) =>
                          Math.min(MAX_LYRICS_FONT_SIZE, size + LYRICS_FONT_SIZE_STEP),
                        )
                      }
                    >
                      <Plus className="size-4" />
                    </Button>
                  </div>
                )}
              </div>

              {lyricsView === "image" && hasZombiLyricsImage ? (
                <div className="relative min-h-0 flex-1 overflow-hidden bg-black">
                  <Image
                    src="/images/lyrics/zombi.jpg"
                    alt="Lyrics artwork for Зомбі"
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
                  <pre
                    className="whitespace-pre-wrap break-words font-sans leading-relaxed"
                    style={{ fontSize: `${lyricsFontSize}px` }}
                  >{song.lyrics}</pre>
                </div>
              )}

              <div
                className="space-y-2 border-t bg-background px-4 pt-3"
                style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
              >
                <p className="text-muted-foreground truncate text-center text-sm">
                  {activeTrack === "karaoke" ? "Karaoke" : "Original"} · {song.title}
                </p>
                {currentAudioUrl && (
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground w-10 text-right text-xs tabular-nums">
                      {formatTime(playbackPosition)}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={duration > 0 ? duration : 1}
                      step={0.1}
                      value={Math.min(playbackPosition, duration)}
                      onChange={(event) => seekTo(Number(event.currentTarget.value))}
                      disabled={duration <= 0}
                      aria-label="Seek playback position"
                      className="accent-primary h-2 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <span className="text-muted-foreground w-10 text-xs tabular-nums">
                      {formatTime(duration)}
                    </span>
                  </div>
                )}
                {currentAudioUrl ? (
                  <div className="flex justify-center">
                    <Button
                      size="lg"
                      onClick={togglePlay}
                      className="w-full sm:max-w-sm"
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
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center text-sm">
                    No audio available
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}
