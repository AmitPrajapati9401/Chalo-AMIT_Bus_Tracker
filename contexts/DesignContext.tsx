
import React, { createContext, useState, useContext, useMemo, useEffect } from 'react';
import { DesignStyle } from '../types';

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

export interface DesignProfile {
  id: DesignStyle;
  theme: Theme;
}

// Themes
const voyageTheme: Theme = { name: 'Voyage', colors: { background: '#f3f4f6', foreground: '#111827', primary: '#8b5cf6', secondary: '#f59e0b', textOnPrimary: '#ffffff' } };
const darkTheme: Theme = { name: 'Brutalist Dark', colors: { background: '#333333', foreground: '#FFFFFF', primary: '#FFD700', secondary: '#808080', textOnPrimary: '#333333' } };
const ghibliTheme: Theme = { name: 'Ghibli', colors: { background: '#f4f1ea', foreground: '#4a4441', primary: '#5a8a7c', secondary: '#d4c8be', textOnPrimary: '#f4f1ea' } };
const materialYouTheme: Theme = { name: 'Material You', colors: { background: '#fef7ff', foreground: '#1e1b1e', primary: '#6750a4', secondary: '#e8def8', textOnPrimary: '#ffffff' } };
const monochromeTheme: Theme = { name: 'Monochrome', colors: { background: '#111111', foreground: '#FFFFFF', primary: '#FFFFFF', secondary: '#444444', textOnPrimary: '#111111' } };
const cyberpunkTheme: Theme = { name: 'Cyberpunk', colors: { background: '#0a0a23', foreground: '#00ffcc', primary: '#ff00ff', secondary: '#3d3ddc', textOnPrimary: '#ffffff' } };

// Mapped data structure based on user request
export const designProfiles: DesignProfile[] = [
    { id: DesignStyle.NEUBRUTALISM, theme: darkTheme },
    { id: DesignStyle.FLAT, theme: voyageTheme },
    { id: DesignStyle.MATERIAL3, theme: materialYouTheme },
    { id: DesignStyle.GHIBLI, theme: ghibliTheme },
    { id: DesignStyle.CYBERPUNK, theme: cyberpunkTheme },
    { id: DesignStyle.GLASSMORPHISM, theme: monochromeTheme },
];

export const predefinedDesigns = Object.values(DesignStyle);

interface DesignContextType {
  design: DesignStyle;
  theme: Theme;
  designProfile: DesignProfile;
  setDesignProfileById: (designId: DesignStyle) => void;
}

const DesignContext = createContext<DesignContextType | undefined>(undefined);

export const DesignProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Set default to Glassmorphism as requested
  const [designProfile, setDesignProfile] = useState<DesignProfile>(
      designProfiles.find(p => p.id === DesignStyle.GLASSMORPHISM) || designProfiles[0]
  );

  const setDesignProfileById = (designId: DesignStyle) => {
    const newProfile = designProfiles.find(p => p.id === designId) || designProfiles[0];
    setDesignProfile(newProfile);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-design', designProfile.id);

    root.style.setProperty('--color-background', designProfile.theme.colors.background);
    root.style.setProperty('--color-foreground', designProfile.theme.colors.foreground);
    root.style.setProperty('--color-primary', designProfile.theme.colors.primary);
    root.style.setProperty('--color-secondary', designProfile.theme.colors.secondary);
    root.style.setProperty('--color-text-on-primary', designProfile.theme.colors.textOnPrimary);
    
    document.body.style.backgroundColor = designProfile.theme.colors.background;
  }, [designProfile]);

  const value = useMemo(() => ({
    design: designProfile.id,
    theme: designProfile.theme,
    designProfile,
    setDesignProfileById,
  }), [designProfile]);

  return (
    <DesignContext.Provider value={value}>
      {children}
    </DesignContext.Provider>
  );
};

export const useDesign = (): DesignContextType => {
  const context = useContext(DesignContext);
  if (!context) {
    throw new Error('useDesign must be used within a DesignProvider');
  }
  return context;
};
