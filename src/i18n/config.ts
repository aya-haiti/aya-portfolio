// ─────────────────────────────────────────────────────────────
//  Languages
//  English is the default and lives at "/", French lives at "/fr".
//  Every piece of text has an `en` and an `fr` value (type Localized).
// ─────────────────────────────────────────────────────────────

export const languages = ["en", "fr"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";

export type Localized<T = string> = Record<Lang, T>;

/** Prefix a path with the language segment: ("fr", "/projects/x") → "/fr/projects/x". */
export function localePath(lang: Lang, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Same page in the other language. */
export function switchPath(target: Lang, pathWithoutLang: string) {
  return localePath(target, pathWithoutLang);
}

export const htmlLang: Localized = { en: "en", fr: "fr" };
export const ogLocale: Localized = { en: "en_US", fr: "fr_FR" };
