
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface HeaderProps {
    onSOSClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSOSClick }) => {
  const { design } = useDesign();
  const [isTranslated, setIsTranslated] = useState(false);

  const handleToggleTranslation = () => {
    setIsTranslated(!isTranslated);
  };

  const getHeaderClasses = () => {
    switch(design) {
      case DesignStyle.FLAT:
        return "bg-[var(--color-background)]/95 backdrop-blur-md border-b border-[var(--color-foreground)]/10";
      case DesignStyle.GLASSMORPHISM:
        return "bg-black/20 backdrop-blur-lg border-b border-white/10";
      case DesignStyle.GHIBLI:
        return "bg-[#f4f1ea]/90 backdrop-blur-sm border-b border-[#d4c8be]";
      case DesignStyle.MATERIAL3:
        return "bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-foreground)]/5";
      case DesignStyle.CYBERPUNK:
        return "bg-black/80 backdrop-blur-sm border-b border-[var(--color-primary)] shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.3)]";
      default:
        return "bg-[var(--color-background)] border-b-4 border-[var(--color-foreground)]";
    }
  }

  const headerClasses = `${getHeaderClasses()} px-6 py-4 flex justify-center items-center relative z-50 sticky top-0 transition-all duration-300`;

  return (
    <header className={headerClasses}>
        <h1 
            onClick={handleToggleTranslation}
            className="font-modak text-outlined text-4xl sm:text-5xl cursor-pointer select-none transition-transform active:scale-95 hover:scale-105 text-center"
            title={isTranslated ? 'Switch to English' : 'Switch to Devanagari'}
        >
            {isTranslated ? 'चलो - अमित' : 'CHALO - AMIT'}
        </h1>
    </header>
  );
};
