import { useLanguageStore } from "~/shared/lib/language.store";

// import enJson from "~/shared/assets/i18n/en.json";
import jaJson from "~/shared/assets/i18n/ja.json";
import koJson from "~/shared/assets/i18n/ko.json";

import { LOCAL_STORAGE_LANGUAGE_KEY } from "~/shared/config/constants";
import { LANGUAGES } from "~/shared/config/enums/language.enum";

const languages: { [index: string]: any } = {
  // EN: enJson,
  JA: jaJson,
  KO: koJson,
};

const useLanguage = () => {
  const language = useLanguageStore((state) => state.language);
  const mui = useLanguageStore((state) => state.mui);
  const _setLanguage = useLanguageStore((state) => state.setLanguage);
  const _setMui = useLanguageStore((state) => state.setDictionary);

  const setLanguage = (language: LANGUAGES) => {
    _setLanguage(language);
    _setMui(languages[language] ?? languages[LANGUAGES.JA]);

    if (localStorage) {
      localStorage?.setItem(LOCAL_STORAGE_LANGUAGE_KEY, language);
    }

    switch (language) {
      // case LANGUAGES.EN:
      //   document.documentElement.style.fontFamily = '"Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Roboto", sans-serif';
      //   break;
      case LANGUAGES.JA:
        document.documentElement.style.fontFamily = '"Noto Sans JP", "Noto Sans KR", "Noto Sans SC", "Roboto", sans-serif';
        break;
      case LANGUAGES.KO:
        document.documentElement.style.fontFamily = '"Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Roboto", sans-serif';
        break;
      // case LANGUAGES.ZH:
      //   document.documentElement.style.fontFamily = '"Noto Sans SC", "Noto Sans KR", "Noto Sans JP", "Roboto", sans-serif';
      //   break;
      default:
        document.documentElement.style.fontFamily = '"Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Roboto", sans-serif';
    }
  };

  const refreshLanguage = () => {
    return new Promise<void>((resolve) => {
      const lang = localStorage?.getItem(LOCAL_STORAGE_LANGUAGE_KEY) || LANGUAGES.JA;
      setLanguage(lang as LANGUAGES);
      resolve();
    });
  };

  return { language, setLanguage, mui, refreshLanguage };
};

export default useLanguage;
