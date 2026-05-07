import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { regions, languages, formatPrice as formatPriceUtil, getTranslation, isRTL } from './i18n';

interface LocaleContextType {
  region: string;
  language: string;
  ready: boolean;
  setLocale: (region: string, language: string) => void;
  resetLocale: () => void;
  t: (key: string, replacements?: Record<string, string>) => string;
  formatPrice: (usdAmount: number) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const STORAGE_KEY = 'nhance.locale.v1';

interface LocaleProviderProps {
  children: React.ReactNode;
}

export const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const [region, setRegion] = useState<string>('US');
  const [language, setLanguage] = useState<string>('en');
  const [ready, setReady] = useState<boolean>(false);

  // Load locale from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const { region: storedRegion, language: storedLanguage } = JSON.parse(stored);
        if (regions[storedRegion] && languages[storedLanguage]) {
          setRegion(storedRegion);
          setLanguage(storedLanguage);
        }
      } catch (e) {
        console.error('Failed to parse stored locale:', e);
      }
    }
    setReady(true);
  }, []);

  // Update document attributes when language changes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRTL(language) ? 'rtl' : 'ltr';
  }, [language]);

  const setLocale = useCallback((newRegion: string, newLanguage: string) => {
    if (!regions[newRegion] || !languages[newLanguage]) {
      console.error('Invalid region or language:', newRegion, newLanguage);
      return;
    }

    setRegion(newRegion);
    setLanguage(newLanguage);
    
    // Persist to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ region: newRegion, language: newLanguage }));
  }, []);

  const resetLocale = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    // Force a page reload to show the locale picker again
    window.location.reload();
  }, []);

  const t = useCallback((key: string, replacements?: Record<string, string>) => {
    let translation = getTranslation(key, language);
    
    // Handle replacements like {expertise} -> actual value
    if (replacements) {
      Object.entries(replacements).forEach(([placeholder, value]) => {
        translation = translation.replace(`{${placeholder}}`, value);
      });
    }
    
    return translation;
  }, [language]);

  const formatPrice = useCallback((usdAmount: number) => {
    return formatPriceUtil(usdAmount, region);
  }, [region]);

  const value: LocaleContextType = {
    region,
    language,
    ready,
    setLocale,
    resetLocale,
    t,
    formatPrice,
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};