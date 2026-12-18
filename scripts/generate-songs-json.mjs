import "dotenv/config";
import { readFile, writeFile, mkdir } from "node:fs/promises";

const androidLyricsXmlPath = process.env.ANDROID_LYRICS_XML || "/Users/dmytro/development/Android/Java/personal/production_projects/SenseOfSilence/data/src/main/res/values/lyrics.xml";

const albums = [
  {
    slug: "vidchuttya-tyshi-lp",
    category: "SENSE_OF_SILENCE_LP",
    title: "Відчуття.Тиші LP",
    band: "SENSE_OF_SILENCE",
    sortOrder: 0,
    songs: [
      ["Зима", "https://dl.dropboxusercontent.com/s/rejj8j70vfrqkhx/vidchuttjatishi_zima.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/euliunjj8jq8yk5m3km6r/zima-instrumental.mp3?rlkey=02qaic58nvwya0qhun396yz7a&st=bza11jfz&raw=1"],
      ["Noli Respicere", "https://dl.dropboxusercontent.com/s/21fq52yct8doqcs/vidchuttjatishi_noli_respicere.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/xi2f1gmkomlyc1m59ljsi/noli-respicere-instrumental.mp3?rlkey=8yl477j1lu4g3zt9me4cjv5en&st=n9sf8z3z&raw=1"],
      ["Востаннє", "https://dl.dropboxusercontent.com/s/rkyxorqro17mmpg/vidchuttjatishi_vostann.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/u0oz4kos3nxoxq5odlcq5/vostannye-instrumental.mp3?rlkey=2xr504yf58gwmjm61z0gyyl6o&st=flaj43o2&raw=1"],
      ["Смак Мого Забуття", "https://dl.dropboxusercontent.com/s/qr89gp2hbz625r8/v_dchuttya_tish_smak_mogo_zabuttya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/ffprxzqedho8sw4nmykr2/smak-mogo-zabuttya-instrumental.mp3?rlkey=2946jzrgfirei37nm4ziolmv0&st=yb7spjql&raw=1"],
      ["Промені", "https://dl.dropboxusercontent.com/s/km6ghrarkxtmh8d/v_dchuttya_tish_promen.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/m1pfhbj5d9sa7cb7hlmb0/promeni-instrumental.mp3?rlkey=2usoa2uch57197gjjxeo337at&st=ssb9krxq&raw=1"],
      ["Безодня", "https://dl.dropboxusercontent.com/s/lomxsrjdwwu9nx1/v_dchuttya_tish_bezodnya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/049jysojnhqdfmfzme004/bezodnya-instrumental.mp3?rlkey=nyx1fsncxnhbok47xv20megxt&st=kp53mwn0&raw=1"],
      ["Не край", "https://dl.dropboxusercontent.com/s/9aotpzh7bih21sz/v_dchuttya_tish_ne_kraj.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/4cmmdixmug3wynex4d69y/ne-kraj-instrumental.mp3?rlkey=pqq4ox78e6yjtqkk9k4flrqaj&st=nes1z6d8&raw=1"],
      ["Знову Страх", "https://dl.dropboxusercontent.com/s/q8fajbsf4mei35s/v_dchuttya_tish_znovu_strah.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/xaqk1s34gw0t151whfm8s/znovu-strakh-instrumental.mp3?rlkey=ybii7mbqj9p3im5ymzthlhw1i&st=yz3d9hke&raw=1"],
      ["Навпіл", "https://dl.dropboxusercontent.com/s/vdks9vbgxpagu3l/vidchuttjatishi_navpil.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/e1dbm0frvjjvxp9nym9u1/navpil-instrumental.mp3?rlkey=x3hou4w3ndhfp6yelul66dtx1&st=v7setw7k&raw=1"],
      ["Зап'ястя", "https://dl.dropboxusercontent.com/s/10z7nl8nrs31cx0/v_dchuttya_tish_zapyastya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/d0w70g2t1gppux6w4rn6t/zapyastya-instrumental.mp3?rlkey=edmmhpg7h50bf2y8g9e7ttyx5&st=vq9a1vdj&raw=1"],
      ["Падаю", "https://dl.dropboxusercontent.com/s/uwm86lkgg7yhiae/vidchuttjatishi_padaju.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/4b6p7kol52wz02dja04f0/padayu-instrumental.mp3?rlkey=9li9bix7rdbf3dpimk5eqqm70&st=icr9ojmm&raw=1"],
      ["Навесні", "https://dl.dropboxusercontent.com/s/ws2eqsqpz0k9c4g/vidchuttjatishi_navesni.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/xya7924x5ljnubekbdwic/navesni-instrumental.mp3?rlkey=fek34l64hnf1040cicxhqsvsn&st=07aynn81&raw=1"],
      ["Алєся (Пєсняри cover)", "https://dl.dropboxusercontent.com/s/euvixrmvq1mz298/v_dchuttya_tish_alesya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/ijet03emf26g06phafmz7/alesya-instrumental.mp3?rlkey=acxooaut7qsis4xfysb4cl8s8&st=1zuq3o3z&raw=1"],
    ],
  },
  {
    slug: "crime",
    category: "CRIME",
    title: "Злочин",
    band: "SENSE_OF_SILENCE",
    sortOrder: 1,
    songs: [
      ["До Астарти", "https://dl.dropboxusercontent.com/s/efbpgqzlq5thjw5/vdchuttya_tsh_do_astart.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/p06cbvojhkktl4mpmtvv0/do-astarty-instrumental.mp3?rlkey=isuxhhtlxf4hoab6sdn8pbr49&st=80skbl2q&raw=1"],
      ["angelscream", "https://dl.dropboxusercontent.com/s/w7lf917wx95p2sh/v_dchuttya_tish_angelscream.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/xd4qpoo01ruvjpvbslb23/angelscream-instrumental.mp3?rlkey=o0b24e8wl3dntxs1crwytxqd7&st=4d3ftr67&raw=1"],
      ["Зомбі (album version)", "https://dl.dropboxusercontent.com/s/lnd6w3j6ii3hbe5/vdchuttya_tish_zomb.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1"],
      ["Не хотів", "https://dl.dropboxusercontent.com/s/iffhhdwy0pe8i61/vdchuttya_tish_ne_khotv.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/0prbgjnwko59noza0d8wh/ne-khotiv-instrumental.mp3?rlkey=u4w6doiebvaaob77gm0g7sm4p&st=jfipxbke&raw=1"],
      ["Злочин", "https://dl.dropboxusercontent.com/s/5n9pkv2zqwt8ezg/vdchuttya_tish_zlochin.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/1nwsf0x2y5ycz38i7s8jn/zlochin-instrumental.mp3?rlkey=gmrg7gqgpbui2gn8e4ih2stie&st=sef9zk78&raw=1"],
    ],
  },
  {
    slug: "zombi",
    category: "ZOMBI",
    title: "Зомбі",
    band: "SENSE_OF_SILENCE",
    sortOrder: 2,
    songs: [
      ["Зомбі", "https://dl.dropboxusercontent.com/s/nruud0f79562bbd/vdchuttya_tish_zomb.mp3?dl=1", "https://dl.dropboxusercontent.com/s/jvny4los44wys3y/zombi.jpg?dl=1"],
      ["Зомбі (aContrari Post-Apocalyptic Dubstep Mix)", "https://dl.dropboxusercontent.com/s/ujmilm6ag09nmy9/vdchuttya_tish_zomb_acontrari_post_apocalyptic_dubstep_mix.mp3?dl=1", "https://dl.dropboxusercontent.com/s/jvny4los44wys3y/zombi.jpg?dl=1"],
      ["ゾンビ", "https://dl.dropboxusercontent.com/s/v1h0lfbzh7oimb7/vidchuttia_tyshi_zombi_jap.mp3?dl=1", "https://dl.dropboxusercontent.com/s/jvny4los44wys3y/zombi.jpg?dl=1"],
      ["Зомбі (instrumental)", "https://dl.dropboxusercontent.com/s/pn3bdn4erq4u1xs/vidchuttia_tyshi_zombi_instrumental.mp3?dl=1", "https://dl.dropboxusercontent.com/s/jvny4los44wys3y/zombi.jpg?dl=1"],
    ],
  },
  {
    slug: "bonus",
    category: "BONUS",
    title: "Bonus Track",
    band: "SENSE_OF_SILENCE",
    sortOrder: 3,
    songs: [
      ["Noli Respicere (Culturno rmx)", "https://dl.dropboxusercontent.com/s/858ck6l24awaehp/v_dchuttya_tish_noli_respicere_culturno_rmx_dub_step_ukraine.mp3?dl=1", "https://dl.dropboxusercontent.com/s/luge6ysksfvmj7r/vt_dnb120.webp?dl=1"],
      ["Відлітай (demo)", "https://dl.dropboxusercontent.com/s/uekwyrwmdlbyxxs/sense_of_silence_fly_away.mp3?dl=1", "https://dl.dropboxusercontent.com/s/zimzody148ljo1d/pic_vt_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/azj03sf419a09v9xsuvsm/vidlitay-demo-instrumental.mp3?rlkey=eggzyf9wcnowx6nnyhewqtj7t&st=ik8091ki&raw=1"],
      ["шепіт", "https://dl.dropboxusercontent.com/s/2okcrty6yu12onu/sense_of_silence_whisper.mp3?dl=1", "https://dl.dropboxusercontent.com/s/wxjck5v5ilvzest/pic_whisper_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/thwy4mowxzabspuvq0l7r/shepit-instrumental.mp3?rlkey=psxp98w2py7hi2x2qwopcbd75&st=pfe0stn4&raw=1"],
      ["Число ненависті", "https://dl.dropboxusercontent.com/s/6chfkej0hugac0z/sense_of_silence_hate_number.mp3?dl=1", "https://dl.dropboxusercontent.com/s/v6iqiiuk19p9upj/pic_hate_number_cover.jpg?dl=1", "https://dl.dropboxusercontent.com/scl/fi/3ty0w4axhd9dzpek51f26/chyslo-nenavysti-instrumental.mp3?rlkey=kx8u6w1sjymgkrr8lkdqeqtvw&st=fg5kfmpq&raw=1"],
    ],
  },
  {
    slug: "zigmund-afraid",
    category: "ZIGMUND_AFRAID",
    title: "Zigmund Afraid",
    band: "ZIGMUND_AFRAID",
    sortOrder: 4,
    songs: [
      ["Abroad", "https://dl.dropboxusercontent.com/s/bx0vcz2ph8ntngu/zigmund_afraid_abroad.mp3?dl=1", "https://dl.dropboxusercontent.com/s/66v5kzgi01gcda0/ic_za.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/51tz17ijxx1r0mf60qs5y/abroad-instrumental.mp3?rlkey=mpu6pn596p3una7a26ekvie86&st=ft6mb9kx&raw=1"],
      ["Abroad (Retroflex Encoded)", "https://dl.dropboxusercontent.com/s/1a1ie7j56t0bp77/zigmund_afraid_abroad_retroflex_encoded.mp3?dl=1", "https://dl.dropboxusercontent.com/s/luge6ysksfvmj7r/vt_dnb120.webp?dl=1"],
      ["Pleasure was mine (∞)", "https://dl.dropboxusercontent.com/s/5960o0g06ejai9m/zigmund_afraid_pleasure_was_mine.mp3?dl=1", "https://dl.dropboxusercontent.com/s/2dffvikunch56vs/pwm.webp?dl=1", "https://dl.dropboxusercontent.com/scl/fi/50maqv52540uz2xnybesj/pleasure-was-mine-instrumental.mp3?rlkey=j58cycu5yme9amldi7sq7i7wg&st=wnbtclen&raw=1"],
    ],
  },
];

const androidSongLyrics = [
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 1, title: "Зима", resource: "lyrics_winter" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 2, title: "Noli Respicere", resource: "lyrics_noli_respicere" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 3, title: "Востаннє", resource: "lyrics_last_time" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 4, title: "Смак Мого Забуття", resource: "lyrics_taste_of_my_oblivion" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 5, title: "Промені", resource: "lyrics_rays" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 6, title: "Безодня", resource: "lyrics_abyss" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 7, title: "Не край", resource: "lyrics_not_the_end" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 8, title: "Знову Страх", resource: "lyrics_fear_again" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 9, title: "Навпіл", resource: "lyrics_in_half" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 10, title: "Зап'ястя", resource: "lyrics_wrist" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 11, title: "Падаю", resource: "lyrics_falling" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 12, title: "Навесні", resource: "lyrics_in_the_spring" },
  { albumSlug: "vidchuttya-tyshi-lp", trackNumber: 13, title: "Алєся (Пєсняри cover)", resource: "lyrics_alesia" },
  { albumSlug: "zombi", trackNumber: 1, title: "Зомбі", resource: "lyrics_zombi" },
  { albumSlug: "zombi", trackNumber: 2, title: "Зомбі (aContrari Post-Apocalyptic Dubstep Mix)", resource: "lyrics_zombi" },
  { albumSlug: "zombi", trackNumber: 3, title: "ゾンビ", resource: "lyrics_japanese_zombie" },
  { albumSlug: "zombi", trackNumber: 4, title: "Зомбі (instrumental)", resource: "lyrics_zombi" },
  { albumSlug: "crime", trackNumber: 1, title: "До Астарти", resource: "lyrics_to_astarta" },
  { albumSlug: "crime", trackNumber: 2, title: "angelscream", resource: "lyrics_angelscream" },
  { albumSlug: "crime", trackNumber: 3, title: "Зомбі (album version)", resource: "lyrics_zombi" },
  { albumSlug: "crime", trackNumber: 4, title: "Не хотів", resource: "lyrics_did_not_want" },
  { albumSlug: "crime", trackNumber: 5, title: "Злочин", resource: "lyrics_crime" },
  { albumSlug: "bonus", trackNumber: 2, title: "Відлітай (demo)", resource: "lyrics_fly_away" },
  { albumSlug: "bonus", trackNumber: 3, title: "шепіт", resource: "lyrics_whisper" },
  { albumSlug: "bonus", trackNumber: 4, title: "Число ненависті", resource: "lyrics_hate_number" },
  { albumSlug: "zigmund-afraid", trackNumber: 1, title: "Abroad", resource: "lyrics_abroad" },
  { albumSlug: "zigmund-afraid", trackNumber: 3, title: "Pleasure was mine (∞)", resource: "lyrics_pleasure_was_mine" },
];

function decodeAndroidResourceText(value) {
  const xmlDecoded = value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
    if (entity[0] !== "#") {
      return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[entity.toLowerCase()];
    }
    const codePoint = entity[1].toLowerCase() === "x"
      ? Number.parseInt(entity.slice(2), 16)
      : Number.parseInt(entity.slice(1), 10);
    return String.fromCodePoint(codePoint);
  });

  return xmlDecoded.replace(/\\(u[0-9a-f]{4}|[\s\S])/gi, (match, escaped) => {
    if (escaped[0].toLowerCase() === "u") {
      return String.fromCharCode(Number.parseInt(escaped.slice(1), 16));
    }
    return { n: "\n", r: "\r", t: "\t", "\\": "\\", "'": "'", '"': '"' }[escaped] ?? match;
  });
}

async function main() {
  let resources = new Map();
  try {
    const xml = await readFile(androidLyricsXmlPath, "utf8");
    for (const [, attributes, value] of xml.matchAll(/<string\b([^>]*)>([\s\S]*?)<\/string>/g)) {
      const name = attributes.match(/\bname="([^"]+)"/)?.[1];
      if (name?.startsWith("lyrics_")) {
        resources.set(name, decodeAndroidResourceText(value));
      }
    }
  } catch {
    console.warn("Notice: Android lyrics.xml not found; preserving existing lyrics if present.");
  }

  // Preserve lyrics from existing data/songs.json if available
  let existingLyricsMap = new Map();
  try {
    const existingContent = await readFile("data/songs.json", "utf8");
    const existingData = JSON.parse(existingContent);
    for (const album of existingData.albums || []) {
      for (const song of album.songs || []) {
        if (song.lyrics) {
          existingLyricsMap.set(`${album.slug}:${song.trackNumber}`, song.lyrics);
        }
      }
    }
  } catch {}

  const outputAlbums = [];

  for (const albumData of albums) {
    const coverUrl = albumData.songs[0]?.[2] ?? null;
    const songsList = [];

    for (const [index, [title, audioUrl, songCoverUrl, karaokeAudioUrl]] of albumData.songs.entries()) {
      const trackNumber = index + 1;
      const mapping = androidSongLyrics.find(
        (l) => l.albumSlug === albumData.slug && l.trackNumber === trackNumber && l.title === title
      );
      const lyrics = (mapping ? resources.get(mapping.resource) : null) || existingLyricsMap.get(`${albumData.slug}:${trackNumber}`) || null;

      songsList.push({
        trackNumber,
        title,
        audioUrl,
        karaokeAudioUrl: karaokeAudioUrl || null,
        coverUrl: songCoverUrl,
        lyrics,
      });
    }

    outputAlbums.push({
      slug: albumData.slug,
      category: albumData.category,
      title: albumData.title,
      band: albumData.band,
      coverUrl,
      sortOrder: albumData.sortOrder,
      songs: songsList,
    });
  }

  await mkdir("data", { recursive: true });
  await writeFile("data/songs.json", JSON.stringify({ albums: outputAlbums }, null, 2), "utf8");
  console.log("Successfully generated data/songs.json");
}

main().catch(console.error);
