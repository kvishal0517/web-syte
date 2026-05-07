/**
 * Theme Switcher JavaScript
 * 
 * Simple utility for switching between British-themed CSS themes
 * with localStorage persistence
 */

// Theme configuration
const themes = [
  { name: 'default', label: 'Default', description: 'Clean and modern' },
  { name: 'royal', label: 'Royal Windsor', description: 'Classic navy and gold' },
  { name: 'london-fog', label: 'London Fog', description: 'Sophisticated grays' },
  { name: 'highlands', label: 'Scottish Highlands', description: 'Deep greens and heather' },
  { name: 'garden', label: 'English Garden', description: 'Soft roses and sage' },
  { name: 'countryside', label: 'Welsh Countryside', description: 'Earthy browns and sky blues' }
];

// Theme Switcher Class
class ThemeSwitcher {
  constructor() {
    this.currentTheme = this.getStoredTheme() || 'default';
    this.applyTheme(this.currentTheme);
  }

  // Get theme from localStorage
  getStoredTheme() {
    return localStorage.getItem('british-theme');
  }

  // Save theme to localStorage
  saveTheme(themeName) {
    localStorage.setItem('british-theme', themeName);
  }

  // Apply theme to body element
  applyTheme(themeName) {
    // Remove all theme classes
    document.body.className = document.body.className
      .split(' ')
      .filter(c => !c.startsWith('theme-'))
      .join(' ');

    // Apply new theme class (except for default)
    if (themeName !== 'default') {
      document.body.classList.add(`theme-${themeName}`);
    }

    // Save to localStorage
    this.saveTheme(themeName);
    this.currentTheme = themeName;

    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('themeChanged', { 
      detail: { theme: themeName } 
    }));
  }

  // Switch to a specific theme
  switchTheme(themeName) {
    const theme = themes.find(t => t.name === themeName);
    if (theme) {
      this.applyTheme(themeName);
      return true;
    }
    return false;
  }

  // Get current theme info
  getCurrentTheme() {
    return themes.find(t => t.name === this.currentTheme);
  }

  // Get all available themes
  getThemes() {
    return themes;
  }

  // Cycle to next theme
  nextTheme() {
    const currentIndex = themes.findIndex(t => t.name === this.currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    this.switchTheme(themes[nextIndex].name);
  }

  // Cycle to previous theme
  previousTheme() {
    const currentIndex = themes.findIndex(t => t.name === this.currentTheme);
    const prevIndex = (currentIndex - 1 + themes.length) % themes.length;
    this.switchTheme(themes[prevIndex].name);
  }
}

// Initialize theme switcher when DOM is ready
let themeSwitcher;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    themeSwitcher = new ThemeSwitcher();
  });
} else {
  themeSwitcher = new ThemeSwitcher();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ThemeSwitcher;
}