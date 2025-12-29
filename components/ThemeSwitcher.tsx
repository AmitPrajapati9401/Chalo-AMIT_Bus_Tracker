import React from 'react';
import { useTheme, predefinedThemes, Theme } from '../contexts/ThemeContext';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface ThemeSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
}

const ColorPicker: React.FC<{ label: string; colorKey: keyof Theme['colors'] }> = ({ label, colorKey }) => {
  const { theme, setCustomColor } = useTheme();
  const { design } = useDesign();

  const getColorPickerInputClasses = () => {
    switch (design) {
        case DesignStyle.FLAT:
            return "w-16 h-10 p-1 bg-transparent border border-[var(--color-secondary)] rounded-md cursor-pointer";
        case DesignStyle.GLASSMORPHISM:
             return "w-16 h-10 p-1 bg-white/10 border border-white/20 rounded-lg cursor-pointer";
        case DesignStyle.MATERIAL3:
            return "w-16 h-10 p-1 bg-transparent border-none rounded-full cursor-pointer shadow-inner";
        case DesignStyle.GHIBLI:
            return "w-16 h-10 p-1 bg-transparent border border-[var(--color-secondary)] rounded-lg cursor-pointer";
        case DesignStyle.CYBERPUNK:
            return "w-16 h-10 p-1 bg-transparent border border-[var(--color-secondary)] cursor-pointer";
        case DesignStyle.NEUBRUTALISM:
        default:
            return "w-16 h-10 p-1 bg-transparent border-2 border-[var(--color-foreground)] cursor-pointer";
    }
  }
  
  return (
    <div className="flex items-center justify-between">
      <label htmlFor={`${colorKey}-picker`} className="text-[var(--color-foreground)] capitalize font-bold">{label}</label>
      <input
        id={`${colorKey}-picker`}
        type="color"
        value={theme.colors[colorKey]}
        onChange={(e) => setCustomColor(colorKey, e.target.value)}
        className={getColorPickerInputClasses()}
      />
    </div>
  );
};

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ isOpen, onClose }) => {
  const { theme, setTheme } = useTheme();
  const { design } = useDesign();

  if (!isOpen) {
    return null;
  }

  const getModalContainerStyle = () => {
    switch (design) {
        case DesignStyle.FLAT:
            return "bg-[var(--color-background)] rounded-lg shadow-xl border border-gray-200/50";
        case DesignStyle.GLASSMORPHISM:
            return "bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl";
        case DesignStyle.MATERIAL3:
            return "bg-[var(--color-background)] rounded-3xl shadow-2xl";
        case DesignStyle.GHIBLI:
            return "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-xl";
        case DesignStyle.CYBERPUNK:
            return "bg-black/80 border border-[var(--color-primary)] scanline-container";
        case DesignStyle.NEUBRUTALISM:
        default:
            return "bg-[var(--color-background)] border-4 border-[var(--color-primary)]";
    }
  }

  const getThemeButtonClasses = (isActive: boolean) => {
    const commonBase = 'p-3 uppercase font-bold tracking-wider transition-all duration-200';
    switch (design) {
        case DesignStyle.FLAT:
            return `${commonBase} rounded-md ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-secondary)] text-[var(--color-foreground)] hover:brightness-110'}`;
        case DesignStyle.GLASSMORPHISM:
             return `${commonBase} rounded-xl backdrop-blur-lg ${isActive ? 'bg-white/30 border border-white/40' : 'bg-white/10 border border-white/20 text-[var(--color-foreground)] hover:bg-white/20'}`;
        case DesignStyle.MATERIAL3:
            return `${commonBase} normal-case rounded-full ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-md' : 'bg-[var(--color-secondary)] text-[var(--color-primary)] font-semibold hover:shadow-sm'}`;
        case DesignStyle.GHIBLI:
            return `${commonBase} normal-case rounded-xl ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] hover:bg-[var(--color-secondary)]'}`;
        case DesignStyle.CYBERPUNK:
            return `${commonBase} font-vt323 border border-[var(--color-primary)] ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[0_0_8px_var(--color-primary)]' : 'bg-transparent text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]'}`;
        case DesignStyle.NEUBRUTALISM:
        default:
            return `${commonBase} border-2 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-[var(--color-primary)]' : 'bg-transparent text-[var(--color-foreground)] border-[var(--color-foreground)] hover:bg-[var(--color-secondary)]'}`;
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className={`${getModalContainerStyle()} p-6 w-full max-w-md m-4 flex flex-col gap-6`} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-black text-[var(--color-primary)] tracking-tighter">THEME SELECTOR</h2>
          <button onClick={onClose} className="text-3xl font-bold text-[var(--color-foreground)] hover:text-[var(--color-primary)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.26 10.74l-2.52 2.52M10.74 10.74l2.52 2.52" opacity=".4"></path>
            </svg>
          </button>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[var(--color-foreground)] uppercase tracking-wider mb-2">Predefined Themes</h3>
          <div className="grid grid-cols-2 gap-2">
            {predefinedThemes.map((pTheme) => (
              <button
                key={pTheme.name}
                onClick={() => setTheme(pTheme)}
                className={getThemeButtonClasses(theme.name === pTheme.name)}
              >
                {pTheme.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-[var(--color-foreground)] uppercase tracking-wider">Custom Colors ({theme.name})</h3>
            <button
                onClick={() => setTheme(predefinedThemes[0])}
                className="text-sm font-bold text-[var(--color-foreground)] hover:text-[var(--color-primary)] uppercase tracking-wider border-b-2 border-transparent hover:border-[var(--color-primary)] transition-colors duration-200"
                aria-label="Reset colors to default theme"
            >
                Reset to Default
            </button>
          </div>
          <div className="flex flex-col gap-4">
              <ColorPicker label="Background" colorKey="background" />
              <ColorPicker label="Foreground" colorKey="foreground" />
              <ColorPicker label="Primary" colorKey="primary" />
              <ColorPicker label="Secondary" colorKey="secondary" />
              <ColorPicker label="Text on Primary" colorKey="textOnPrimary" />
          </div>
        </div>
      </div>
    </div>
  );
};