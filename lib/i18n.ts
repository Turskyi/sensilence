export const LOCALES = ["uk", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uk";

export const LOCALE_COOKIE_NAME = "sensilence_lang";

export const PRIVACY_LAST_UPDATED = {
  uk: "грудень 2026 р.",
  en: "December 2026",
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vidchuttiatyshi.com";

export function isValidLocale(
  value: string | undefined | null,
): value is Locale {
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
      homeTitle: "Відчуття.Тиші - пісні, тексти та караоке",
      songsTitle: "Пісні",
      description:
        "«Відчуття.Тиші» (Sense.Of.Silence) та Zigmund Afraid. Український рок-гурт, створений 10 вересня 2004 року в Запоріжжі. Слухайте всі пісні, тексти та караоке онлайн.",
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
      iosApp: "iOS-застосунок",
      privacyPolicy: "Політика конфіденційності",
    },
    privacy: {
      title: "Політика конфіденційності",
      lastUpdated: `Останнє оновлення: ${PRIVACY_LAST_UPDATED.uk}`,
      intro: `Ця Політика конфіденційності пояснює, як вебсайт «Відчуття.Тиші» (Sense.Of.Silence) за адресою ${SITE_URL} та відповідний мобільний додаток обробляють інформацію.`,
      sections: {
        webAnalytics: {
          title: "Вебсайт та аналітика",
          content: `Вебсайт розташований за адресою ${SITE_URL} і використовує Google Analytics для збору загальної та анонімної статистики відвідувачів (кількість користувачів, перегляди сторінок) з метою покращення роботи сайту.`,
        },
        iosApp: {
          title: "Мобільний додаток для iOS",
          content:
            "Мобільний додаток «Відчуття.Тиші» для iOS не збирає жодних персональних даних користувачів і не використовує трекінг (NSPrivacyTracking = false, збір даних відсутній).",
        },
        contact: {
          title: "Контакти",
          content:
            "Якщо у вас виникли запитання щодо цієї Політики конфіденційності, будь ласка, звертайтеся за електронною адресою: dmytro@turskyi.com.",
        },
      },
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
      officialVideos: "Кліпи",
      officialWebsite: "Офіційний сайт гурту",
      lyricsArchive: "Тексти пісень і караоке",
      zigmundWebsite: "Офіційний сайт гурту Zigmund Afraid",
    },
    songsPage: {
      heading: "Пісні",
      subtitle: "Відчуття.Тиші | Sense.Of.Silence",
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
      watchOfficialClip: "Дивитись кліп",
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
      homeTitle: "Відчуття.Тиші | Sense.Of.Silence",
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
      iosApp: "iOS App",
      privacyPolicy: "Privacy Policy",
    },
    privacy: {
      title: "Privacy Policy",
      lastUpdated: `Last updated: ${PRIVACY_LAST_UPDATED.en}`,
      intro: `This Privacy Policy explains how the «Відчуття.Тиші» (Sense.Of.Silence) website at ${SITE_URL} and companion mobile applications handle information.`,
      sections: {
        webAnalytics: {
          title: "Website & Analytics",
          content: `The website hosted at ${SITE_URL} uses Google Analytics to collect aggregate, anonymous visitor statistics (such as user counts and page views) to help improve the site experience.`,
        },
        iosApp: {
          title: "iOS Mobile Application",
          content:
            "The «Відчуття.Тиші» iOS mobile application does not collect any personal user data and does not track users (NSPrivacyTracking = false, no data collected).",
        },
        contact: {
          title: "Contact Us",
          content:
            "If you have any questions regarding this Privacy Policy, please contact us at: dmytro@turskyi.com.",
        },
      },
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
      officialVideos: "Videos",
      officialWebsite: "Official band website",
      lyricsArchive: "Lyrics and karaoke archive",
      zigmundWebsite: "Zigmund Afraid official band website",
    },
    songsPage: {
      heading: "Songs",
      subtitle: "Відчуття.Тиші | Sense.Of.Silence",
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
      watchOfficialClip: "Watch clip",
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
