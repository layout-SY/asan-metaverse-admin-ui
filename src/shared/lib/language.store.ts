import { create } from "zustand";

type LanguageDictionary = Record<string, string>;

type LanguageState = {
  language: string;
  mui: LanguageDictionary;
  setLanguage: (language: string) => void;
  setDictionary: (dictionary: LanguageDictionary) => void;
};

export const useLanguageStore = create<LanguageState>((set) => ({
  language: "",
  mui: {},
  setLanguage: (language) => set({ language }),
  setDictionary: (dictionary) => set({ mui: dictionary }),
}));
