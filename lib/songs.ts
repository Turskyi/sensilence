import songsData from "@/data/songs.json";

export type Band = "SENSE_OF_SILENCE" | "ZIGMUND_AFRAID";

export type RawSong = {
  trackNumber: number;
  title: string;
  audioUrl: string | null;
  karaokeAudioUrl: string | null;
  coverUrl: string | null;
  lyrics: string | null;
};

export type RawAlbum = {
  slug: string;
  category: string;
  title: string;
  band: Band;
  coverUrl: string;
  sortOrder: number;
  songs: RawSong[];
};

export type SongLinkInfo = {
  title: string;
  slug: string;
  trackNumber: number;
};

export type EnrichedSong = RawSong & {
  slug: string;
  band: Band;
  album: {
    slug: string;
    title: string;
    category: string;
    coverUrl: string;
    band: Band;
  };
  prevSong: SongLinkInfo | null;
  nextSong: SongLinkInfo | null;
};

export const SONG_SLUG_MAP: Record<string, string> = {
  Зима: "zyma",
  "Noli Respicere": "noli-respicere",
  Востаннє: "vostannye",
  "Смак Мого Забуття": "smak-mogo-zabuttya",
  Промені: "promeni",
  Безодня: "bezodnya",
  "Не край": "ne-kray",
  "Знову Страх": "znovu-strakh",
  Навпіл: "navpil",
  "Зап'ястя": "zapyastya",
  Падаю: "padayu",
  Навесні: "navesni",
  "Алєся (Пєсняри cover)": "alesya-pesnyary-cover",
  "До Астарти": "do-astarty",
  angelscream: "angelscream",
  "Зомбі (album version)": "zombi-album-version",
  "Не хотів": "ne-khotiv",
  Злочин: "zlochyn",
  Зомбі: "zombi",
  "Зомбі (aContrari Post-Apocalyptic Dubstep Mix)":
    "zombi-acontrari-post-apocalyptic-dubstep-mix",
  ゾンビ: "zombi-japanese",
  "Зомбі (instrumental)": "zombi-instrumental",
  "Noli Respicere (Culturno rmx)": "noli-respicere-culturno-rmx",
  "Відлітай (demo)": "vidlitay-demo",
  шепіт: "shepit",
  "Число ненависті": "chyslo-nenavysti",
  Abroad: "abroad",
  "Abroad (Retroflex Encoded)": "abroad-retroflex-encoded",
  "Pleasure was mine (∞)": "pleasure-was-mine",
};

export function getSongSlug(title: string): string {
  if (SONG_SLUG_MAP[title]) {
    return SONG_SLUG_MAP[title];
  }
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function getAllAlbums(): RawAlbum[] {
  return songsData.albums as RawAlbum[];
}

export function getAllSongs(): EnrichedSong[] {
  const albums = getAllAlbums();
  const allSongs: EnrichedSong[] = [];

  for (const album of albums) {
    const albumSongsCount = album.songs.length;
    for (let i = 0; i < albumSongsCount; i++) {
      const song = album.songs[i];
      const prev = i > 0 ? album.songs[i - 1] : null;
      const next = i < albumSongsCount - 1 ? album.songs[i + 1] : null;

      allSongs.push({
        ...song,
        slug: getSongSlug(song.title),
        band: album.band,
        album: {
          slug: album.slug,
          title: album.title,
          category: album.category,
          coverUrl: album.coverUrl,
          band: album.band,
        },
        prevSong: prev
          ? {
              title: prev.title,
              slug: getSongSlug(prev.title),
              trackNumber: prev.trackNumber,
            }
          : null,
        nextSong: next
          ? {
              title: next.title,
              slug: getSongSlug(next.title),
              trackNumber: next.trackNumber,
            }
          : null,
      });
    }
  }

  return allSongs;
}

export function getSongBySlug(slug: string): EnrichedSong | undefined {
  const songs = getAllSongs();
  return songs.find((s) => s.slug === slug);
}
