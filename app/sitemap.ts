import { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/i18n";
import { getAllSongs } from "@/lib/songs";

const STATIC_DATE = new Date("2026-12-18T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const songs = getAllSongs();
  const routes = ["", "/songs", "/privacy"];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const route of routes) {
      sitemapEntries.push({
        url: `${SITE_URL}/${locale}${route}`,
        lastModified: STATIC_DATE,
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : route === "/songs" ? 0.8 : 0.5,
      });
    }

    for (const song of songs) {
      sitemapEntries.push({
        url: `${SITE_URL}/${locale}/songs/${song.slug}`,
        lastModified: STATIC_DATE,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  return sitemapEntries;
}
