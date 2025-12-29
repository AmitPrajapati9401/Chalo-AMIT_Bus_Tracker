import React from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

// Extend the standard HTML button attributes
interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isActive?: boolean;
}

export const BrutalistButton: React.FC<BrutalistButtonProps> = ({ children, className = '', isActive = false, ...rest }) => {
  const { design } = useDesign();

  const getStyle = () => {
    const commonBase = 'px-6 py-3 font-bold transition-all duration-200 ease-in-out';
    
    switch (design) {
      case DesignStyle.FLAT:
        return {
          base: `${commonBase} uppercase tracking-wider rounded-md`,
          active: isActive ? 'text-[var(--color-text-on-primary)] bg-[var(--color-primary)]' : 'text-[var(--color-foreground)] bg-[var(--color-secondary)]',
          hover: 'hover:brightness-110 hover:-translate-y-px',
          transform: 'active:scale-[0.98]',
        };
      case DesignStyle.GLASSMORPHISM:
        return {
          base: `${commonBase} uppercase tracking-wider rounded-xl shadow-lg backdrop-blur-lg transition-colors`,
          active: isActive 
            ? 'bg-white/20 text-[var(--color-foreground)] border border-white/30' 
            : 'bg-white/10 text-[var(--color-foreground)] border border-white/20',
          hover: 'hover:bg-white/25 hover:-translate-y-px',
          transform: 'active:scale-[0.98]',
        };
      case DesignStyle.MATERIAL3:
         return {
          base: `${commonBase} normal-case font-semibold tracking-normal rounded-full transition-shadow, transform`,
          active: isActive 
            ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm' 
            : 'bg-[var(--color-secondary)] text-[var(--color-primary)]',
          hover: 'hover:shadow-md hover:-translate-y-px',
          transform: 'active:scale-[0.98]',
        };
      case DesignStyle.GHIBLI:
        return {
          base: `${commonBase} normal-case tracking-normal rounded-xl`,
          active: isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm' : 'bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)]',
          hover: 'hover:bg-[var(--color-secondary)] hover:border-[var(--color-secondary)] hover:-translate-y-px',
          transform: 'active:scale-[0.98]',
        };
      case DesignStyle.CYBERPUNK:
        return {
          base: `${commonBase} uppercase font-vt323 tracking-widest border border-[var(--color-primary)]`,
          active: isActive 
            ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[0_0_8px_var(--color-primary)]' 
            : 'bg-transparent text-[var(--color-primary)]',
          hover: 'hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)] hover:shadow-[0_0_12px_var(--color-primary)]',
          transform: 'active:scale-[0.98] active:translate-y-px',
        };
      case DesignStyle.NEUBRUTALISM:
      default:
        return {
          base: `${commonBase} uppercase tracking-wider border-2 border-[var(--color-foreground)]`,
          active: isActive 
            ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[3px_3px_0px_var(--color-foreground)]' 
            : 'bg-transparent text-[var(--color-foreground)]',
          hover: 'hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)] hover:shadow-[3px_3px_0px_var(--color-foreground)]',
          transform: 'active:scale-[0.98] active:translate-x-px active:translate-y-px active:shadow-none',
        };
    }
  };

  const style = getStyle();
  
  const stateClasses = rest.disabled
    ? 'bg-gray-400 text-gray-700 cursor-not-allowed opacity-60'
    : `${style.active} ${style.hover} ${style.transform}`;

  return (
    <button
      {...rest}
      className={`${style.base} ${stateClasses} ${className}`}
    >
      {children}
    </button>
  );
};