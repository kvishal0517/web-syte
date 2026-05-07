import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemePicker } from '../ThemePicker';
import { ThemeProvider } from '../../contexts/ThemeContext';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Helper function to render with ThemeProvider
const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider>
      {component}
    </ThemeProvider>
  );
};

describe('ThemePicker Component', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorageMock.clear();
    // Reset body classes
    document.body.className = '';
  });

  test('renders theme picker button with moon icon', () => {
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    expect(button).toBeInTheDocument();
    
    // Check for moon icon (SVG)
    const moonIcon = button.querySelector('svg');
    expect(moonIcon).toBeInTheDocument();
  });

  test('opens dropdown when button is clicked', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    
    // Initially dropdown should not be visible
    expect(screen.queryByText('Choose Theme')).not.toBeInTheDocument();
    
    // Click button to open dropdown
    await user.click(button);
    
    // Dropdown should now be visible
    expect(screen.getByText('Choose Theme')).toBeInTheDocument();
  });

  test('displays all available themes in dropdown', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Check for all theme options
    expect(screen.getByText('Default')).toBeInTheDocument();
    expect(screen.getByText('Royal Windsor')).toBeInTheDocument();
    expect(screen.getByText('London Fog')).toBeInTheDocument();
    expect(screen.getByText('Scottish Highlands')).toBeInTheDocument();
    expect(screen.getByText('English Garden')).toBeInTheDocument();
    expect(screen.getByText('Welsh Countryside')).toBeInTheDocument();
  });

  test('selects theme and applies correct class to body', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Select Royal Windsor theme
    const royalTheme = screen.getByRole('button', { name: /select royal windsor theme/i });
    await user.click(royalTheme);
    
    // Check if theme class is applied to body
    expect(document.body.classList.contains('theme-royal')).toBe(true);
    
    // Check if theme is saved to localStorage
    expect(localStorage.getItem('nhance.theme')).toBe('royal');
  });

  test('removes theme class when switching to default', async () => {
    const user = userEvent.setup();
    
    // Set initial theme
    document.body.classList.add('theme-royal');
    localStorage.setItem('nhance.theme', 'royal');
    
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Select Default theme
    const defaultTheme = screen.getByRole('button', { name: /select default theme/i });
    await user.click(defaultTheme);
    
    // Check if theme class is removed from body
    expect(document.body.classList.contains('theme-royal')).toBe(false);
    
    // Check if default is saved to localStorage
    expect(localStorage.getItem('nhance.theme')).toBe('default');
  });

  test('shows currently active theme indicator', async () => {
    const user = userEvent.setup();
    
    // Set initial theme
    localStorage.setItem('nhance.theme', 'garden');
    
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Find the active theme indicator
    const activeIndicators = screen.getAllByText('Currently active');
    expect(activeIndicators).toHaveLength(1);
    
    // Check if it's associated with the correct theme
    const gardenThemeButton = screen.getByRole('button', { name: /select english garden theme/i });
    expect(gardenThemeButton).toContainElement(activeIndicators[0]);
  });

  test('closes dropdown when clicking outside', async () => {
    const user = userEvent.setup();
    renderWithTheme(
      <div>
        <ThemePicker />
        <div data-testid="outside-element">Outside</div>
      </div>
    );
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Dropdown should be open
    expect(screen.getByText('Choose Theme')).toBeInTheDocument();
    
    // Click outside
    const outsideElement = screen.getByTestId('outside-element');
    await user.click(outsideElement);
    
    // Dropdown should be closed
    await waitFor(() => {
      expect(screen.queryByText('Choose Theme')).not.toBeInTheDocument();
    });
  });

  test('persists theme selection across page reloads', () => {
    // Set a theme in localStorage
    localStorage.setItem('nhance.theme', 'highlands');
    
    renderWithTheme(<ThemePicker />);
    
    // The component should apply the saved theme on mount
    expect(document.body.classList.contains('theme-highlands')).toBe(true);
  });

  test('handles keyboard navigation', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    
    // Focus the button and press Enter to open
    button.focus();
    await user.keyboard('{Enter}');
    
    // Dropdown should be open
    expect(screen.getByText('Choose Theme')).toBeInTheDocument();
    
    // Press Escape to close
    await user.keyboard('{Escape}');
    
    // Dropdown should be closed
    await waitFor(() => {
      expect(screen.queryByText('Choose Theme')).not.toBeInTheDocument();
    });
  });

  test('displays theme color previews', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Check if color preview dots are rendered
    const colorDots = document.querySelectorAll('[style*="background-color"]');
    
    // Each theme has 3 color dots, and we have 6 themes
    expect(colorDots.length).toBeGreaterThanOrEqual(18);
  });

  test('applies custom className prop', () => {
    renderWithTheme(<ThemePicker className="custom-class" />);
    
    const container = document.querySelector('.custom-class');
    expect(container).toBeInTheDocument();
  });

  test('has proper ARIA attributes', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    
    // Check initial ARIA attributes
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-haspopup', 'true');
    
    // Open dropdown
    await user.click(button);
    
    // Check updated ARIA attributes
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('ThemePicker Integration Tests', () => {
  beforeEach(() => {
    localStorageMock.clear();
    document.body.className = '';
  });

  test('theme switching updates all themed elements', async () => {
    const user = userEvent.setup();
    
    // Create a test component that uses theme variables
    const ThemedComponent = () => (
      <div>
        <ThemePicker />
        <div 
          data-testid="themed-element" 
          style={{ 
            backgroundColor: 'var(--primary)',
            color: 'var(--foreground)'
          }}
        >
          Themed Content
        </div>
      </div>
    );
    
    renderWithTheme(<ThemedComponent />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // Switch to a different theme
    const gardenTheme = screen.getByRole('button', { name: /select english garden theme/i });
    await user.click(gardenTheme);
    
    // The themed element should now use the new theme's CSS variables
    const themedElement = screen.getByTestId('themed-element');
    const computedStyle = window.getComputedStyle(themedElement);
    
    // Note: In a real browser environment, the CSS variables would be resolved
    // In the test environment, we're mainly checking that the theme class is applied
    expect(document.body.classList.contains('theme-garden')).toBe(true);
  });

  test('multiple theme pickers stay synchronized', async () => {
    const user = userEvent.setup();
    
    // Render multiple theme pickers
    renderWithTheme(
      <div>
        <ThemePicker />
        <ThemePicker />
      </div>
    );
    
    const buttons = screen.getAllByRole('button', { name: /theme picker/i });
    expect(buttons).toHaveLength(2);
    
    // Open first picker and select a theme
    await user.click(buttons[0]);
    const royalTheme = screen.getByRole('button', { name: /select royal windsor theme/i });
    await user.click(royalTheme);
    
    // Open second picker
    await user.click(buttons[1]);
    
    // Check if the second picker shows the same theme as active
    const activeIndicators = screen.getAllByText('Currently active');
    expect(activeIndicators).toHaveLength(1);
    
    // Verify it's the Royal Windsor theme
    const royalThemeInSecondPicker = screen.getAllByRole('button', { name: /select royal windsor theme/i })[0];
    expect(royalThemeInSecondPicker).toContainElement(activeIndicators[0]);
  });
});

// Accessibility tests
describe('ThemePicker Accessibility', () => {
  test('is keyboard accessible', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    // Tab to the theme picker button
    await user.tab();
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    expect(button).toHaveFocus();
    
    // Open with keyboard
    await user.keyboard('{Enter}');
    
    // Dropdown should be open
    expect(screen.getByText('Choose Theme')).toBeInTheDocument();
    
    // Tab through theme options
    await user.tab();
    const firstThemeOption = screen.getByRole('button', { name: /select default theme/i });
    expect(firstThemeOption).toHaveFocus();
  });

  test('announces theme changes to screen readers', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ThemePicker />);
    
    const button = screen.getByRole('button', { name: /theme picker/i });
    await user.click(button);
    
    // All theme buttons should have proper aria-labels
    const themeButtons = screen.getAllByRole('button', { name: /select .* theme/i });
    expect(themeButtons.length).toBe(6);
    
    themeButtons.forEach(button => {
      expect(button).toHaveAttribute('aria-label');
    });
  });
});