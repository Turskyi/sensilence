import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL must be set to seed the sensilence database.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const albums = [
  {
    slug: "vidchuttya-tyshi-lp",
    category: "SENSE_OF_SILENCE_LP",
    title: "Відчуття.Тиші LP",
    band: "SENSE_OF_SILENCE",
    sortOrder: 0,
    songs: [
      ["Зима", "https://dl.dropboxusercontent.com/s/rejj8j70vfrqkhx/vidchuttjatishi_zima.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/zima-instrumental.mp3"],
      ["Noli Respicere", "https://dl.dropboxusercontent.com/s/21fq52yct8doqcs/vidchuttjatishi_noli_respicere.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/noli-respicere-instrumental.mp3"],
      ["Востаннє", "https://dl.dropboxusercontent.com/s/rkyxorqro17mmpg/vidchuttjatishi_vostann.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/vostannye-instrumental.mp3"],
      ["Смак Мого Забуття", "https://dl.dropboxusercontent.com/s/qr89gp2hbz625r8/v_dchuttya_tish_smak_mogo_zabuttya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/smak-mogo-zabuttya-instrumental.mp3"],
      ["Промені", "https://dl.dropboxusercontent.com/s/km6ghrarkxtmh8d/v_dchuttya_tish_promen.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/promeni-instrumental.mp3"],
      ["Безодня", "https://dl.dropboxusercontent.com/s/lomxsrjdwwu9nx1/v_dchuttya_tish_bezodnya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/bezodnya-instrumental.mp3"],
      ["Не край", "https://dl.dropboxusercontent.com/s/9aotpzh7bih21sz/v_dchuttya_tish_ne_kraj.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/ne-kraj-instrumental.mp3"],
      ["Знову Страх", "https://dl.dropboxusercontent.com/s/q8fajbsf4mei35s/v_dchuttya_tish_znovu_strah.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/znovu-strakh-instrumental.mp3"],
      ["Навпіл", "https://dl.dropboxusercontent.com/s/vdks9vbgxpagu3l/vidchuttjatishi_navpil.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/navpil-instrumental.mp3"],
      ["Зап'ястя", "https://dl.dropboxusercontent.com/s/10z7nl8nrs31cx0/v_dchuttya_tish_zapyastya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/zapyastya-instrumental.mp3"],
      ["Падаю", "https://dl.dropboxusercontent.com/s/uwm86lkgg7yhiae/vidchuttjatishi_padaju.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/padayu-instrumental.mp3"],
      ["Навесні", "https://dl.dropboxusercontent.com/s/ws2eqsqpz0k9c4g/vidchuttjatishi_navesni.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/navesni-instrumental.mp3"],
      ["Алєся (Пєсняри cover)", "https://dl.dropboxusercontent.com/s/euvixrmvq1mz298/v_dchuttya_tish_alesya.mp3?dl=1", "https://dl.dropboxusercontent.com/s/gc2kdydcrt9c9um/logo_black.webp?dl=1", "/audio/karaoke/alesya-instrumental.mp3"],
    ],
  },
  {
    slug: "crime",
    category: "CRIME",
    title: "Злочин",
    band: "SENSE_OF_SILENCE",
    sortOrder: 1,
    songs: [
      ["До Астарти", "https://dl.dropboxusercontent.com/s/efbpgqzlq5thjw5/vdchuttya_tsh_do_astart.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "/audio/karaoke/do-astarty-instrumental.mp3"],
      ["angelscream", "https://dl.dropboxusercontent.com/s/w7lf917wx95p2sh/v_dchuttya_tish_angelscream.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "/audio/karaoke/angelscream-instrumental.mp3"],
      ["Зомбі (album version)", "https://dl.dropboxusercontent.com/s/lnd6w3j6ii3hbe5/vdchuttya_tish_zomb.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1"],
      ["Не хотів", "https://dl.dropboxusercontent.com/s/iffhhdwy0pe8i61/vdchuttya_tish_ne_khotv.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "/audio/karaoke/ne-khotiv-instrumental.mp3"],
      ["Злочин", "https://dl.dropboxusercontent.com/s/5n9pkv2zqwt8ezg/vdchuttya_tish_zlochin.mp3?dl=1", "https://dl.dropboxusercontent.com/s/z8teg5p90400o8b/pic_crime_cover.jpg?dl=1", "/audio/karaoke/zlochin-instrumental.mp3"],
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
      ["Відлітай (demo)", "https://dl.dropboxusercontent.com/s/uekwyrwmdlbyxxs/sense_of_silence_fly_away.mp3?dl=1", "https://dl.dropboxusercontent.com/s/zimzody148ljo1d/pic_vt_cover.jpg?dl=1", "/audio/karaoke/vidlitay-demo-instrumental.mp3"],
      ["шепіт", "https://dl.dropboxusercontent.com/s/2okcrty6yu12onu/sense_of_silence_whisper.mp3?dl=1", "https://dl.dropboxusercontent.com/s/wxjck5v5ilvzest/pic_whisper_cover.jpg?dl=1", "/audio/karaoke/shepit-instrumental.mp3"],
      ["Число ненависті", "https://dl.dropboxusercontent.com/s/6chfkej0hugac0z/sense_of_silence_hate_number.mp3?dl=1", "https://dl.dropboxusercontent.com/s/v6iqiiuk19p9upj/pic_hate_number_cover.jpg?dl=1", "/audio/karaoke/chyslo-nenavysti-instrumental.mp3"],
    ],
  },
  {
    slug: "zigmund-afraid",
    category: "ZIGMUND_AFRAID",
    title: "Zigmund Afraid",
    band: "ZIGMUND_AFRAID",
    sortOrder: 4,
    songs: [
      ["Abroad", "https://dl.dropboxusercontent.com/s/bx0vcz2ph8ntngu/zigmund_afraid_abroad.mp3?dl=1", "https://dl.dropboxusercontent.com/s/66v5kzgi01gcda0/ic_za.webp?dl=1", "/audio/karaoke/abroad-instrumental.mp3"],
      ["Abroad (Retroflex Encoded)", "https://dl.dropboxusercontent.com/s/1a1ie7j56t0bp77/zigmund_afraid_abroad_retroflex_encoded.mp3?dl=1", "https://dl.dropboxusercontent.com/s/luge6ysksfvmj7r/vt_dnb120.webp?dl=1"],
      ["Pleasure was mine (∞)", "https://dl.dropboxusercontent.com/s/5960o0g06ejai9m/zigmund_afraid_pleasure_was_mine.mp3?dl=1", "https://dl.dropboxusercontent.com/s/2dffvikunch56vs/pwm.webp?dl=1", "/audio/karaoke/pleasure-was-mine-instrumental.mp3"],
    ],
  },
];

try {
  await prisma.$transaction(async (transaction) => {
    for (const albumData of albums) {
      const coverUrl = albumData.songs[0]?.[2] ?? null;
      const album = await transaction.album.upsert({
        where: { slug: albumData.slug },
        create: {
          slug: albumData.slug,
          category: albumData.category,
          title: albumData.title,
          band: albumData.band,
          coverUrl,
          sortOrder: albumData.sortOrder,
        },
        update: {
          category: albumData.category,
          title: albumData.title,
          band: albumData.band,
          coverUrl,
          sortOrder: albumData.sortOrder,
        },
      });

      for (const [index, [title, audioUrl, songCoverUrl, karaokeAudioUrl]] of albumData.songs.entries()) {
        const trackNumber = index + 1;
        const song = {
          title,
          trackNumber,
          audioUrl,
          karaokeAudioUrl: karaokeAudioUrl ?? null,
          coverUrl: songCoverUrl,
          band: albumData.band,
        };

        await transaction.song.upsert({
          where: {
            albumId_trackNumber: {
              albumId: album.id,
              trackNumber,
            },
          },
          create: {
            ...song,
            albumId: album.id,
          },
          update: song,
        });
      }
    }
  });

  const [albumCount, songCount] = await Promise.all([
    prisma.album.count(),
    prisma.song.count(),
  ]);
  console.log(`Seeded ${albumCount} albums and ${songCount} songs.`);
} finally {
  await prisma.$disconnect();
}
