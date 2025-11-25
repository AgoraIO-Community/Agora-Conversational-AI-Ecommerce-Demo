export interface Country {
  code: string;
  name: string;
  flag: string;
  language: string;
  apiLanguage: string;
  ttsVoice: string;
  currency: string;
}

export const countries: Country[] = [
  {
    code: "us",
    name: "United States",
    flag: "🇺🇸",
    language: "en",
    apiLanguage: "en-US",
    ttsVoice: "en-US-AndrewMultilingualNeural",
    currency: "USD",
  },
  {
    code: "mx",
    name: "México",
    flag: "🇲🇽",
    language: "es",
    apiLanguage: "es-MX",
    ttsVoice: "es-MX-DaliaNeural",
    currency: "MXN",
  },
  {
    code: "co",
    name: "Colombia",
    flag: "🇨🇴",
    language: "es",
    apiLanguage: "es-CO",
    ttsVoice: "es-CO-SalomeNeural",
    currency: "COP",
  },
  {
    code: "ar",
    name: "Argentina",
    flag: "🇦🇷",
    language: "ar",
    apiLanguage: "es-AR",
    ttsVoice: "es-AR-ElenaNeural",
    currency: "ARS",
  },
  {
    code: "br",
    name: "Brasil",
    flag: "🇧🇷",
    language: "pt",
    apiLanguage: "pt-BR",
    ttsVoice: "pt-BR-AntonioNeural",
    currency: "BRL",
  },
  {
    code: "cn",
    name: "中国",
    flag: "🇨🇳",
    language: "zh",
    apiLanguage: "zh-CN",
    ttsVoice: "zh-CN-YunxiNeural",
    currency: "CNY",
  },
  {
    code: "jp",
    name: "日本",
    flag: "🇯🇵",
    language: "ja",
    apiLanguage: "ja-JP",
    ttsVoice: "ja-JP-KeitaNeural",
    currency: "JPY",
  },
  {
    code: "fr",
    name: "France",
    flag: "🇫🇷",
    language: "fr",
    apiLanguage: "fr-FR",
    ttsVoice: "fr-FR-DeniseNeural",
    currency: "EUR",
  },
  {
    code: "de",
    name: "Deutschland",
    flag: "🇩🇪",
    language: "de",
    apiLanguage: "de-DE",
    ttsVoice: "de-DE-KatjaNeural",
    currency: "EUR",
  },
  {
    code: "es",
    name: "España",
    flag: "🇪🇸",
    language: "es_es",
    apiLanguage: "es-ES",
    ttsVoice: "es-ES-ElviraNeural",
    currency: "EUR",
  },
  {
    code: "it",
    name: "Italia",
    flag: "🇮🇹",
    language: "it",
    apiLanguage: "it-IT",
    ttsVoice: "it-IT-ElsaNeural",
    currency: "EUR",
  },
];

export function getCountryByCode(code: string): Country | undefined {
  return countries.find((country) => country.code === code);
}

export function getCountryByLanguage(language: string): Country | undefined {
  return countries.find((country) => country.language === language);
}
