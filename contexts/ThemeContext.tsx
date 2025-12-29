
import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';

export interface Theme {
  name: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    textOnPrimary: string;
  };
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  setCustomColor: (colorKey: keyof Theme['colors'], value: string) => void;
}

const voyageTheme: Theme = {
  name: 'Voyage',
  colors: {
    background: '#f3f4f6',
    foreground: '#111827',
    primary: '#8b5cf6',
    secondary: '#f59e0b',
    textOnPrimary: '#ffffff',
  },
};

const darkTheme: Theme = {
  name: 'Brutalist Dark',
  colors: {
    background: '#333333',
    foreground: '#FFFFFF',
    primary: '#FFD700',
    secondary: '#808080',
    textOnPrimary: '#333333',
  },
};

const ghibliTheme: Theme = {
  name: 'Ghibli',
  colors: {
    background: '#f4f1ea',
    foreground: '#4a4441',
    primary: '#5a8a7c',
    secondary: '#d4c8be',
    textOnPrimary: '#f4f1ea',
  },
};

const materialYouTheme: Theme = {
  name: 'Material You',
  colors: {
    background: '#fef7ff',
    foreground: '#1e1b1e',
    primary: '#6750a4',
    secondary: '#e8def8',
    textOnPrimary: '#ffffff',
  },
};

const highContrastTheme: Theme = {
  name: 'High Contrast',
  colors: {
    background: '#000000',
    foreground: '#FFFFFF',
    primary: '#FFFF00',
    secondary: '#FFFFFF',
    textOnPrimary: '#000000',
  },
};


const defaultTheme: Theme = ghibliTheme;

export const predefinedThemes: Theme[] = [
  voyageTheme,
  darkTheme,
  materialYouTheme,
  {
    name: 'Monochrome',
    colors: {
      background: '#111111',
      foreground: '#FFFFFF',
      primary: '#FFFFFF',
      secondary: '#444444',
      textOnPrimary: '#111111',
    },
  },
  ghibliTheme,
  {
    name: 'Cyberpunk',
    colors: {
      background: '#0a0a23', // Very dark navy blue
      foreground: '#00ffcc', // Neon cyan/teal
      primary: '#ff00ff',    // Neon magenta
      secondary: '#3d3ddc',  // Electric blue
      textOnPrimary: '#ffffff',
    },
  },
  highContrastTheme,
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  const setCustomColor = (colorKey: keyof Theme['colors'], value: string) => {
    setTheme(prevTheme => ({
        name: 'Custom',
        colors: {
            ...prevTheme.colors,
            [colorKey]: value,
        }
    }));
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-foreground', theme.colors.foreground);
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-text-on-primary', theme.colors.textOnPrimary);
    
    document.body.style.backgroundColor = theme.colors.background;

  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, setCustomColor }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
