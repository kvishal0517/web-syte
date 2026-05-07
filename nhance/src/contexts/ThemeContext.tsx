import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  currentTheme: string;
  setTheme: (themeId: string) => void;
  themes: ThemeInfo[];
}

interface ThemeInfo {
  id: string;
  name: string;
  description: string;
  preview: {
    primary: string;
    secondary: string;
    background: string;
    accent: string;
  };
}

const themes: ThemeInfo[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'Classic charcoal and coral',
    preview: {
      primary: '#2c3e50',
      secondary: '#34495e',
      background: '#fafbfc',
      accent: '#e74c3c'
    }
  },
  {
    id: 'royal',
    name: 'Royal Windsor',
    description: 'Classic royal navy and gold',
    preview: {
      primary: '#1e3a5f',
      secondary: '#d4af37',
      background: '#faf9f7',
      accent: '#c9302c'
    }
  },
  {
    id: 'london-fog',
    name: 'London Fog',
    description: 'Sophisticated grays and blues',
    preview: {
      primary: '#4a5568',
      secondary: '#5b7c99',
      background: '#f8f9fa',
      accent: '#9b59b6'
    }
  },
  {
    id: 'highlands',
    name: 'Scottish Highlands',
    description: 'Deep greens and heather purples',
    preview: {
      primary: '#2d5a2d',
      secondary: '#8b6f8b',
      background: '#f9faf9',
      accent: '#d2691e'
    }
  },
  {
    id: 'garden',
    name: 'English Garden',
    description: 'Soft roses and sage greens',
    preview: {
      primary: '#6b8e6b',
      secondary: '#c08081',
      background: '#fdfcfb',
      accent: '#daa520'
    }
  },
  {
    id: 'countryside',
    name: 'Welsh Countryside',
    description: 'Earthy browns and sky blues',
    preview: {
      primary: '#8b6f47',
      secondary: '#6495ed',
      background: '#faf8f5',
      accent: '#dc143c'
    }
  }
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'nhance.theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'default';
    }
    return 'default';
  });

  const setTheme = (themeId: string) => {
    // List of all possible theme classes
    const themeClasses = themes
      .map(t => `theme-${t.id}`)
      .filter(c => c !== 'theme-default');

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
    setCurrentTheme(savedTheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
}