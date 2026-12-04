"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type AppLang = "EN" | "HI" | "MR";

interface LanguageContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  cycleLang: () => void;
  speechLocale: string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "EN",
  setLang: () => {},
  cycleLang: () => {},
  speechLocale: "en-IN",
});

const LOCALE_MAP: Record<AppLang, string> = {
  EN: "en-IN",
  HI: "hi-IN",
  MR: "mr-IN",
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLang>("EN");

  useEffect(() => {
    const saved = localStorage.getItem("nayamarg_lang");
    if (saved === "EN" || saved === "HI" || saved === "MR") {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: AppLang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("nayamarg_lang", next);
      document.documentElement.lang = next.toLowerCase();
    }
  };

  const cycleLang = () => {
    setLang(lang === "EN" ? "HI" : lang === "HI" ? "MR" : "EN");
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        cycleLang,
        speechLocale: LOCALE_MAP[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
