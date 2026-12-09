export const locales = ["en", "sq"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Route for each language: English at "/", Albanian at "/sq". */
export const localePath: Record<Locale, string> = {
  en: "/",
  sq: "/sq",
};
