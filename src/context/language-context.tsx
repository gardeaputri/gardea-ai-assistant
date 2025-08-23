"use client";

import type { ReactNode } from "react";
import { createContext, useState, useEffect, useCallback } from "react";
import type { Language, Content } from "@/types";

import en from "@/content/en.json";
import id from "@/content/id.json";
import su from "@/content/su.json";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  content: Content | null;
  t: (key: keyof Content, subkey?: any, index?: number) => any;
}

const translations: Record<Language, Content> = { en, id, su };

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");
  const [content, setContent] = useState<Content | null>(translations.en);

  useEffect(() => {
    setContent(translations[language]);
  }, [language]);

  const t = useCallback(
    (key: keyof Content, subkey?: any, index?: number) => {
      if (!content) return "";
      const mainContent = content[key];
      if (subkey === undefined) {
        return mainContent;
      }
      if (Array.isArray(mainContent) && typeof index === 'number') {
        const item = mainContent[index];
        return typeof item === 'object' && item !== null ? item[subkey] : item;
      }
      if(typeof mainContent === 'object' && mainContent !== null){
        const subContent = (mainContent as any)[subkey];
        if (Array.isArray(subContent) && typeof index === 'number') {
            const item = subContent[index];
            return typeof item === 'object' && item !== null ? item[subkey] : item;
        }
        return subContent;
      }
      return "";
    },
    [content]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
