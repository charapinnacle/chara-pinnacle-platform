"use client";

import { createContext, createElement, useContext } from "react";
import { defaultLocale, type Locale } from "./locale";

const LangContext = createContext<{ lang: Locale; released: boolean }>({ lang: defaultLocale, released: false });

// The root layout and the global error page set the page's language once; a Client Component reads it with useLang.
// released says whether release_languages is on, so the language switcher shows.
export function LangProvider({ lang, released, children }: { lang: Locale; released: boolean; children: React.ReactNode }) {
  return createElement(LangContext.Provider, { value: { lang, released } }, children);
}

export function useLang(): Locale {
  return useContext(LangContext).lang;
}

export function useLanguagesReleased(): boolean {
  return useContext(LangContext).released;
}
