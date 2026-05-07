import { useState, useRef, useEffect } from 'react';
import { Moon } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

// Theme definitions matching the updated WCAG AA compliant themes.css file
const themes = [
  {
    id: 'default',
    name: 'Default',
    description: 'Classic nHänce theme',
    preview: {
      primary: 'oklch(0.48 0.22 280)',
      secondary: 'oklch(0.95 0.01 280)',
      background: 'oklch(0.99 0.005 280)',
      accent: 'oklch(0.72 0.18 30)'
    }
  },
  {
    id: 'royal',
    name: 'Royal Windsor',
    description: 'Classic royal navy and gold',
    preview: {
      primary: '#1a3050',      // Updated for WCAG AA
      secondary: '#b8941f',    // Updated for WCAG AA
      background: '#ffffff',
      accent: '#b91c1c'
    }
  },
  {
    id: 'london-fog',
    name: 'London Fog',
    description: 'Sophisticated grays and blues',
    preview: {
      primary: '#374151',      // Updated for WCAG AA
      secondary: '#4b6584',    // Updated for WCAG AA
      background: '#ffffff',
      accent: '#7c3aed'
    }
  },
  {
    id: 'highlands',
    name: 'Scottish Highlands',
    description: 'Deep greens and heather purples',
    preview: {
      primary: '#14532d',      // Updated for WCAG AA
      secondary: '#6b4c6b',    // Updated for WCAG AA
      background: '#ffffff',
      accent: '#b45309'
    }
  },
  {
    id: 'garden',
    name: 'English Garden',
    description: 'Soft roses and sage greens',
    preview: {
      primary: '#426442',      // Updated for WCAG AA
      secondary: '#9d4a4b',    // Updated for WCAG AA
      background: '#ffffff',
      accent: '#a16207'
    }
  },
  {
    id: 'countryside',
    name: 'Welsh Countryside',
    description: 'Earthy browns and sky blues',
    preview: {
      primary: '#6b4423',      // Updated for WCAG AA
      secondary: '#2563eb',    // Updated for WCAG AA
      background: '#ffffff',
      accent: '#b91c1c'
    }
  }
];

interface ThemePickerProps {
  className?: string;
}

export function ThemePicker({ className }: ThemePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(() => {
    // Get saved theme from localStorage or default to 'default'
    if (typeof window !== 'undefined') {
      return localStorage.getItem('nhance.theme') || 'default';
    }
    return 'default';
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Apply theme on mount and when selectedTheme changes
  useEffect(() => {
    applyTheme(selectedTheme);
  }, [selectedTheme]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  const applyTheme = (themeId: string) => {
    // Remove all theme classes
    const themeClasses = themes.map(t => `theme-${t.id}`).filter(c => c !== 'theme-default');
    document.body.classList.remove(...themeClasses);
    
    // Apply new theme class if not default
    if (themeId !== 'default') {
      document.body.classList.add(`theme-${themeId}`);
    }
    
    // Save to localStorage
    localStorage.setItem('nhance.theme', themeId);
  };

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    setIsOpen(false);
  };

  return (
    <div className={cn('relative', className)} ref={dropdownRef}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group"
        aria-label="Theme picker"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Moon className="h-5 w-5 transition-transform group-hover:scale-110" />
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Choose Theme</h3>
            <div className="space-y-2">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme.id)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg transition-all duration-200',
                    'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20',
                    selectedTheme === theme.id && 'bg-gray-50 ring-2 ring-primary/20'
                  )}
                  aria-label={`Select ${theme.name} theme`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">{theme.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{theme.description}</div>
                    </div>
                    <div className="flex items-center gap-1 ml-3">
                      <div
                        className="w-4 h-4 rounded-full border border-gray-200"
                        style={{ backgroundColor: theme.preview.primary }}
                        aria-hidden="true"
                      />
                      <div
                        className="w-4 h-4 rounded-full border border-gray-200"
                        style={{ backgroundColor: theme.preview.secondary }}
                        aria-hidden="true"
                      />
                      <div
                        className="w-4 h-4 rounded-full border border-gray-200"
                        style={{ backgroundColor: theme.preview.accent }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  {selectedTheme === theme.id && (
                    <div className="mt-2 text-xs text-primary font-medium">Currently active</div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}