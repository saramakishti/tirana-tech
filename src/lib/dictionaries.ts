import type { Metadata } from "next";
import en from "@/dictionaries/en.json";
import sq from "@/dictionaries/sq.json";
import { localePath, type Locale } from "./i18n";
import { SITE_URL } from "./site";

type Shape = typeof en;

/** Optional bits: set to null in a dictionary to hide them on that page. */
type OptionalHero = { tagline: string | null; sticker: string | null };
type OptionalRemind = { sticker: string | null };

export type Dictionary = Omit<Shape, "hero" | "remind"> & {
  hero: Omit<Shape["hero"], keyof OptionalHero> & OptionalHero;
  remind: Omit<Shape["remind"], keyof OptionalRemind> & OptionalRemind;
};

// Typed against the English file so a missing Albanian key fails the build.
const dictionaries: Record<Locale, Dictionary> = { en, sq };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath[locale],
      languages: {
        en: localePath.en,
        sq: localePath.sq,
        "x-default": localePath.en,
      },
    },
  };
}
