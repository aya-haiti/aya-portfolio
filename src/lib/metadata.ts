import type { Metadata } from "next";
import { type Lang, localePath, ogLocale } from "@/i18n/config";
import { profile, profileText } from "@/content/profile";

/** Public site URL: set NEXT_PUBLIC_SITE_URL, otherwise Vercel's production URL is used. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export function buildMetadata(lang: Lang, opts: { path?: string; title?: string; description?: string } = {}): Metadata {
  const t = profileText[lang];
  const path = opts.path ?? "/";
  const fullTitle = opts.title ? `${opts.title} · ${profile.name}` : `${profile.name} · ${t.shortTitle}`;
  const description = opts.description ?? t.metaDescription;
  const image = { url: profile.ogImage, width: 1200, height: 630, alt: `${profile.name} · ${t.shortTitle}` };
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    authors: [{ name: profile.name }],
    icons: { icon: "/icon.svg" },
    alternates: {
      canonical: localePath(lang, path),
      languages: { en: localePath("en", path), fr: localePath("fr", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      siteName: profile.name,
      title: fullTitle,
      description,
      url: localePath(lang, path),
      locale: ogLocale[lang],
      alternateLocale: ogLocale[lang === "en" ? "fr" : "en"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
