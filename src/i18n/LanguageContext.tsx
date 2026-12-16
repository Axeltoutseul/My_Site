import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { en } from '../content/en';
import { fr } from '../content/fr';
import type { Language, SiteContent } from '../content/types';

const STORAGE_KEY = 'lang';
const contents: Record<Language, SiteContent> = { fr, en };

interface LanguageContextValue {
  language: Language;
  content: SiteContent;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null): value is Language {
  return value === 'fr' || value === 'en';
}

// localStorage peut être bloqué par le navigateur : le site doit rester utilisable.
function readStoredLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Choix non mémorisé, sans conséquence sur la visite en cours.
  }
}

function getInitialLanguage(): Language {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLanguage(fromUrl)) return fromUrl;

  const stored = readStoredLanguage();
  if (isLanguage(stored)) return stored;

  const preferred = navigator.languages
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find(isLanguage);
  return preferred ?? 'fr';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState(getInitialLanguage);
  const content = contents[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.meta.description);
  }, [language, content]);

  function setLanguage(next: Language) {
    setLanguageState(next);
    storeLanguage(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  }

  return <LanguageContext value={{ language, content, setLanguage }}>{children}</LanguageContext>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage doit être utilisé dans LanguageProvider');
  return value;
}
