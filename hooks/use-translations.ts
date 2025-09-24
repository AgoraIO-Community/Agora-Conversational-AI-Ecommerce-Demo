import { useState, useMemo } from "react";
import {
  translations,
  type Language,
  type TranslationKey,
} from "@/lib/translations";

export function useTranslations(initialLanguage: Language = "en") {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  const t = useMemo(() => {
    return new Proxy({} as Record<TranslationKey, string>, {
      get: (_, key: TranslationKey) => {
        return translations[language][key];
      },
    });
  }, [language]);

  const changeLanguage = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  return {
    t,
    language,
    changeLanguage,
  };
}
