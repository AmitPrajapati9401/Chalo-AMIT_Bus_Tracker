import React from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface StyledCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const StyledCheckbox: React.FC<StyledCheckboxProps> = ({ label, id, ...rest }) => {
    const { design } = useDesign();
    
    const getLabelClasses = () => {
        const base = "flex items-center gap-2 cursor-pointer p-2 rounded-md font-bold transition-colors text-sm";
        switch(design) {
            case DesignStyle.FLAT: return `${base} hover:bg-[var(--color-primary)]/10`;
            case DesignStyle.MATERIAL3: return `${base} hover:bg-[var(--color-primary)]/10`;
            case DesignStyle.GLASSMORPHISM: return `${base} hover:bg-white/10`;
            case DesignStyle.GHIBLI: return `${base} hover:bg-[var(--color-primary)]/20`;
            default: return `${base} hover:bg-[var(--color-primary)]/20`;
        }
    }
    
    return (
        <label htmlFor={id} className={getLabelClasses()}>
            <input type="checkbox" id={id} className="custom-checkbox" {...rest} />
            <span className="text-[var(--color-foreground)]">{label}</span>
        </label>
    );
};
