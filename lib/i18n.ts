export const LOCALES = ["uk", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uk";

export const LOCALE_COOKIE_NAME = "sensilence_lang";

export function isValidLocale(value: string | undefined | null): value is Locale {
  return value === "uk" || value === "en";
}

export function resolveLocale(value: string | undefined | null): Locale {
  return isValidLocale(value) ? value : DEFAULT_LOCALE;
}

const ALBUM_TITLES: Record<Locale, Record<string, string>> = {
  uk: {
    "vidchuttya-tyshi-lp": "Відчуття.Тиші LP",
    crime: "Злочин",
    zombi: "Зомбі",
    bonus: "Bonus Track",
    "zigmund-afraid": "Zigmund Afraid",
  },
  en: {
    "vidchuttya-tyshi-lp": "Відчуття.Тиші LP (Sense.of.Silence LP)",
    crime: "Злочин (Crime)",
    zombi: "Zombie",
    bonus: "Bonus Track",
    "zigmund-afraid": "Zigmund Afraid",
  },
};

export function getLocalizedAlbumTitle(
  slug: string,
  fallbackTitle: string,
  lang: Locale,
): string {
  return ALBUM_TITLES[lang][slug] ?? fallbackTitle;
}

const ENGLISH_SONG_TITLES: Record<string, string> = {
  Зима: "Зима (Winter)",
  Востаннє: "Востаннє (Last time)",
  "Смак Мого Забуття": "Смак Мого Забуття (Taste of My Oblivion)",
  Промені: "Промені (Rays)",
  Безодня: "Безодня (Abyss)",
  "Не край": "Не край (Not the end)",
  "Знову Страх": "Знову Страх (Fear again)",
  Навпіл: "Навпіл (In half)",
  "Зап'ястя": "Зап'ястя (Wrist)",
  Падаю: "Падаю (Falling)",
  Навесні: "Навесні (In the spring)",
  "Алєся (Пєсняри cover)": "Alesia (Pesniary cover)",
  "До Астарти": "To Astarta",
  "Зомбі (album version)": "Zombie (album version)",
  "Не хотів": "Не хотів (Did not want)",
  Злочин: "Злочин (Crime)",
  Зомбі: "Zombie",
  "Зомбі (aContrari Post-Apocalyptic Dubstep Mix)":
    "Zombie (aContrari Post-Apocalyptic Dubstep Mix)",
  "Зомбі (instrumental)": "Zombie (instrumental)",
  "Відлітай (demo)": "Відлітай (Fly away, demo)",
  шепіт: "шепіт (whisper)",
  "Число ненависті": "Число ненависті (Hate number)",
};

export function getLocalizedSongTitle(title: string, lang: Locale): string {
  if (lang === "uk") return title;
  return ENGLISH_SONG_TITLES[title] ?? title;
}

const dictionaries = {
  uk: {
    meta: {
      siteName: "Відчуття.Тиші",
      titleTemplate: "%s | Відчуття.Тиші",
      homeTitle: "Відчуття.Тиші — Sense.Of.Silence",
      songsTitle: "Пісні",
      description:
        "«Відчуття.Тиші» (Sense.Of.Silence) та Zigmund Afraid. Український рок-гурт, створений 10 вересня 2004 року в Запоріжжі. Слухайте всі пісні онлайн.",
      ogLocale: "uk_UA",
      ogAlt: "Відчуття.Тиші наживо",
    },
    nav: {
      brand: "Відчуття.Тиші",
      home: "Головна",
      music: "Музика",
      photos: "Фото",
      about: "Про гурт",
      contact: "Контакти",
      playCta: "▶ Слухати",
      songs: "Пісні",
    },
    footer: {
      copyright: "© 2026 Відчуття.Тиші",
      facebook: "Facebook",
      facebookGroup: "Група у Facebook",
      instagram: "Instagram",
      androidApp: "Android-застосунок",
    },
    languageSwitcher: {
      buttonLabel: "Мова",
      menuTitle: "Оберіть мову",
      ukrainian: "Українська",
      english: "English",
    },
    home: {
      subtitle: "Український гурт із Запоріжжя. Пісні, тексти та караоке.",
      listenCta: "Слухати пісні",
    },
    songsPage: {
      heading: "Пісні",
      subtitle: "Відчуття.Тиші — Sense.Of.Silence",
      empty: "Пісень ще немає. Запустіть seed після `npx prisma db push`.",
    },
    songItem: {
      track: "Трек",
      karaokeBadge: "Караоке",
      karaokeAvailableTitle: "Доступна караоке-версія",
      original: "Оригінал",
      karaoke: "Караоке",
      play: "Слухати",
      pause: "Пауза",
      noAudio: "Аудіо недоступне",
      showLyrics: "Текст",
      hideLyrics: "Сховати текст",
      fullScreen: "На весь екран",
      openFullscreenAria: "Відкрити текст пісні на весь екран",
      closeFullscreenAria: "Закрити повноекранний текст пісні",
      audioVersionAria: "Версія аудіо",
      lyricsDisplayAria: "Відображення тексту",
      textView: "Текст",
      imageView: "Зображення",
      lyricsFontSizeAria: "Розмір шрифту тексту",
      decreaseFontAria: "Зменшити розмір тексту",
      increaseFontAria: "Збільшити розмір тексту",
      zombiArtworkAlt: "Ілюстрація тексту пісні Зомбі",
      seekAria: "Позиція відтворення",
      resumeError:
        "Не вдалося відновити відтворення після перемикання доріжки.",
    },
    notFound: {
      title: "Сторінку не знайдено",
      description: "Запитана сторінка не існує або була переміщена.",
      backHome: "На головну",
    },
  },
  en: {
    meta: {
      siteName: "Відчуття.Тиші",
      titleTemplate: "%s | Відчуття.Тиші",
      homeTitle: "Відчуття.Тиші — Sense.Of.Silence",
      songsTitle: "Songs",
      description:
        "Відчуття.Тиші (Sense.Of.Silence) and Zigmund Afraid. Ukrainian rock band formed on September 10, 2004 in Zaporizhzhia. Listen to all songs online.",
      ogLocale: "en_US",
      ogAlt: "Відчуття.Тиші live",
    },
    nav: {
      brand: "Відчуття.Тиші",
      home: "Home",
      music: "Music",
      photos: "Photos",
      about: "About",
      contact: "Contact",
      playCta: "▶ Play",
      songs: "Songs",
    },
    footer: {
      copyright: "© 2026 Відчуття.Тиші",
      facebook: "Facebook",
      facebookGroup: "Facebook Group",
      instagram: "Instagram",
      androidApp: "Android App",
    },
    languageSwitcher: {
      buttonLabel: "Language",
      menuTitle: "Choose language",
      ukrainian: "Українська",
      english: "English",
    },
    home: {
      subtitle: "Ukrainian band from Zaporizhzhia. Songs, lyrics and karaoke.",
      listenCta: "Listen to songs",
    },
    songsPage: {
      heading: "Songs",
      subtitle: "Відчуття.Тиші — Sense.Of.Silence",
      empty: "No songs yet. Run the seed after `npx prisma db push`.",
    },
    songItem: {
      track: "Track",
      karaokeBadge: "Karaoke",
      karaokeAvailableTitle: "Karaoke version available",
      original: "Original",
      karaoke: "Karaoke",
      play: "Play",
      pause: "Pause",
      noAudio: "No audio available",
      showLyrics: "Lyrics",
      hideLyrics: "Hide lyrics",
      fullScreen: "Full screen",
      openFullscreenAria: "Open full-screen lyrics",
      closeFullscreenAria: "Close full-screen lyrics",
      audioVersionAria: "Audio version",
      lyricsDisplayAria: "Lyrics display",
      textView: "Text",
      imageView: "Image",
      lyricsFontSizeAria: "Lyrics font size",
      decreaseFontAria: "Decrease lyrics font size",
      increaseFontAria: "Increase lyrics font size",
      zombiArtworkAlt: "Lyrics artwork for Зомбі",
      seekAria: "Seek playback position",
      resumeError: "Unable to resume playback after switching tracks.",
    },
    notFound: {
      title: "Page not found",
      description: "The requested page does not exist or has been moved.",
      backHome: "Back to home",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
