// https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes
export const LANGUAGES = {
  EN: "EN",
  JA: "JA",
  KO: "KO",
  ZH: "ZH",
} as const;
export type LANGUAGES = (typeof LANGUAGES)[keyof typeof LANGUAGES];

export const LANGUAGE_LABELS = {
  EN: "_language_en",
  JA: "_language_ja",
  KO: "_language_ko",
  ZH: "_language_zh",
} as const;
export type LANGUAGE_LABELS = (typeof LANGUAGE_LABELS)[keyof typeof LANGUAGE_LABELS];
