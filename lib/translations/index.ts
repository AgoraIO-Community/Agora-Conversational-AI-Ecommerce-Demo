import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";
import { zh } from "./zh";
import { ar } from "./ar";
import { ja } from "./ja";
import { fr } from "./fr";
import { de } from "./de";
import { es_es } from "./es_es";
import { it } from "./it";

export type Language =
  | "en"
  | "es"
  | "pt"
  | "zh"
  | "ar"
  | "ja"
  | "fr"
  | "de"
  | "es_es"
  | "it";
export type TranslationKey = keyof typeof en;

export const translations = {
  en,
  es,
  pt,
  zh,
  ar,
  ja,
  fr,
  de,
  es_es,
  it,
} as const;

export type Translations = typeof translations;
export type Translation = Translations[Language];

export function getTranslation(
  language: Language,
  key: TranslationKey
): string {
  return translations[language][key];
}
