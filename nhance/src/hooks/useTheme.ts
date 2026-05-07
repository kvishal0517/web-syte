import { useState, useEffect } from 'react';

export interface Theme {
  id: string;
  name: string;
  description: string;
}

const THEME_STORAGE_KEY = 'nhance.theme';

export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'default';
    }
    return 'default';
  });

  // Apply theme class to body
  const applyTheme = (themeId: string) => {
    // List of all possible theme classes
    const themeClasses = [
      'theme-royal',
      'theme-london-fog',
      'theme-highlands',
      'theme-garden',
      'theme-countryside'
    ];

    // Remove all theme classes
    document.body.classList.remove(...themeClasses);
    
    // Apply new theme class if not default
    if (themeId !== 'default') {
      document.body.classList.add(`theme-${themeId}`);
    }
    
    // Save to localStorage
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
    setCurrentTheme(themeId);
  };

  // Apply saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'default';
    if (savedTheme !== 'default') {
      document.body.classList.add(`theme-${savedTheme}`);
    }
  }, []);

  return {
    currentTheme,
    setTheme: applyTheme
  };
}