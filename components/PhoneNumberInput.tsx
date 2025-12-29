import React, { useState, useEffect } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, Country, countries } from '../types';

interface PhoneNumberInputProps {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    required?: boolean;
    error?: string;
}

export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ label, name, value, onChange, required, error }) => {
    const { design } = useDesign();
    const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
    const [numberPart, setNumberPart] = useState('');

    useEffect(() => {
        const country = countries.find(c => value.startsWith(c.code));
        if (country) {
            setSelectedCountry(country);
            setNumberPart(value.substring(country.code.length));
        } else {
            // Default to India if value is invalid or doesn't match
            setSelectedCountry(countries[0]);
            setNumberPart(value.replace(countries[0].code, ''));
        }
    }, [value]);

    const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const country = countries.find(c => c.code === e.target.value);
        if (country) {
            setSelectedCountry(country);
            // Clear number part on country change to avoid validation issues
            setNumberPart('');
            onChange(`${country.code}`);
        }
    };
    
    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
        if (digitsOnly.length <= selectedCountry.digits) {
            setNumberPart(digitsOnly);
            onChange(`${selectedCountry.code}${digitsOnly}`);
        }
    };

    const getElementClasses = (part: 'select' | 'input') => {
        const base = "text-lg p-3 transition-all duration-200 focus:outline-none";
        const commonStyles = {
            [DesignStyle.FLAT]: `bg-[var(--color-secondary)] text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-[var(--color-primary)]`,
            [DesignStyle.GLASSMORPHISM]: `bg-white/10 backdrop-blur-lg border border-white/20 text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-white/50`,
            [DesignStyle.MATERIAL3]: `bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-transparent placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`,
            [DesignStyle.GHIBLI]: `bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`,
            [DesignStyle.CYBERPUNK]: `bg-black/50 text-[var(--color-primary)] border border-[var(--color-primary)] font-vt323 tracking-wider placeholder:text-[var(--color-primary)]/50 focus:shadow-[0_0_8px_var(--color-primary)]`,
            [DesignStyle.NEUBRUTALISM]: `bg-[var(--color-background)] text-[var(--color-foreground)] border-2 border-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:bg-white focus:shadow-[3px_3px_0px_var(--color-foreground)]`,
        };
        const styles = commonStyles[design] || commonStyles[DesignStyle.NEUBRUTALISM];

        if (part === 'select') {
            const selectSpecific = {
                [DesignStyle.FLAT]: 'rounded-l-lg',
                [DesignStyle.GLASSMORPHISM]: 'rounded-l-xl',
                [DesignStyle.MATERIAL3]: 'rounded-l-lg',
                [DesignStyle.GHIBLI]: 'rounded-l-xl',
                [DesignStyle.CYBERPUNK]: '',
                [DesignStyle.NEUBRUTALISM]: '',
            };
            return `${base} w-auto ${styles} ${selectSpecific[design]} pr-8 appearance-none`;
        } else { // input
            const inputSpecific = {
                [DesignStyle.FLAT]: 'rounded-r-lg',
                [DesignStyle.GLASSMORPHISM]: 'rounded-r-xl',
                [DesignStyle.MATERIAL3]: 'rounded-r-lg',
                [DesignStyle.GHIBLI]: 'rounded-r-xl',
                [DesignStyle.CYBERPUNK]: '',
                [DesignStyle.NEUBRUTALISM]: '',
            };
            return `${base} w-full flex-grow ${styles} ${inputSpecific[design]}`;
        }
    };
    
    return (
        <div className="w-full">
            <label className="text-sm font-bold text-[var(--color-foreground)]/80 uppercase tracking-wider">
                {label}{required && '*'}
            </label>
            <div className="flex items-center mt-1">
                <div className="relative flex-shrink-0">
                    <select
                        value={selectedCountry.code}
                        onChange={handleCountryChange}
                        className={getElementClasses('select')}
                        style={{ colorScheme: 'dark' }}
                    >
                        {countries.map(c => (
                            <option key={c.code} value={c.code} className="bg-[var(--color-background)] text-[var(--color-foreground)]">
                                {`${c.code} (${c.name})`}
                            </option>
                        ))}
                    </select>
                     <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[var(--color-foreground)]">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
                <input
                    type="tel"
                    name={name}
                    value={numberPart}
                    onChange={handleNumberChange}
                    placeholder={`${selectedCountry.digits} digits`}
                    required={required}
                    className={getElementClasses('input')}
                />
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};
