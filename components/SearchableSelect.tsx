import React, { useState, useRef, useEffect } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface SearchableSelectProps<T extends object> {
  displayFn: (item: T) => string;
  placeholder: string;
  onSelect: (item: T) => void;
  onSearch: (query: string) => Promise<T[]>;
  onClear?: () => void;
  initialValue?: string;
  onInputChange?: (value: string) => void;
  variant?: 'default' | 'booking';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  disabled?: boolean;
}

const SearchIcon = ({ size = 24 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.5 21a9.5 9.5 0 100-19 9.5 9.5 0 000 19z"></path>
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M22 22l-2-2"></path>
    </svg>
)

const ClearIcon = ({ size = 24 }: { size?: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


export const SearchableSelect = <T extends object>({ 
    displayFn, 
    placeholder, 
    onSelect, 
    onSearch, 
    onClear, 
    initialValue = '', 
    onInputChange, 
    variant = 'default', 
    size = 'md',
    label,
    disabled = false
}: SearchableSelectProps<T>) => {
  const [query, setQuery] = useState(initialValue);
  const [results, setResults] = useState<T[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { design } = useDesign();
  
  // Track the latest request ID to prevent race conditions
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (query.length < 2 || !isOpen || disabled) {
      setResults([]);
      return;
    }

    // Increment request ID for this new search intent
    const currentRequestId = ++requestIdRef.current;

    const handler = setTimeout(() => {
      setIsLoading(true);
      setError(null);
      onSearch(query)
        .then(data => {
          // Only update if this response corresponds to the latest request
          if (currentRequestId === requestIdRef.current) {
            setResults(data);
          }
        })
        .catch(err => {
            if (currentRequestId === requestIdRef.current) {
                console.error("Search failed:", err);
                setError(err.message || "Search failed.");
                setResults([]);
            }
        })
        .finally(() => {
          if (currentRequestId === requestIdRef.current) {
            setIsLoading(false);
          }
        });
    }, 500); // 500ms debounce

    return () => clearTimeout(handler);
  }, [query, onSearch, isOpen, disabled]);

  const handleSelect = (item: T) => {
    setQuery(displayFn(item));
    setIsOpen(false);
    onSelect(item);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      setQuery(e.target.value);
      if (onInputChange) {
          onInputChange(e.target.value);
      }
      setIsOpen(true);
      setError(null); // Clear error on new input
      if (e.target.value === '' && onClear) {
          onClear();
      }
  }
  
  const handleClearInput = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    setError(null);
    if (onClear) {
        onClear();
    }
    if (onInputChange) {
        onInputChange('');
    }
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const getInputClasses = () => {
    const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

    if (variant === 'booking') {
        return `w-full bg-transparent text-xl font-bold text-[var(--color-foreground)] border-none focus:outline-none py-0.5 transition pl-0 pr-8 placeholder:opacity-20 ${disabledClasses}`;
    }

    const sizeClasses = size === 'sm' ? 'text-sm p-2 pl-9 pr-9 h-10' : 'text-lg p-3 pl-12 pr-12';
    const baseInputClasses = `w-full ${sizeClasses} transition-all duration-200 focus:outline-none ${disabledClasses}`;

    switch (design) {
        case DesignStyle.FLAT:
            return `${baseInputClasses} bg-[var(--color-secondary)] text-[var(--color-foreground)] rounded-lg placeholder:text-[var(--color-secondary)] focus:ring-2 focus:ring-[var(--color-primary)]`;
        case DesignStyle.GLASSMORPHISM:
            return `${baseInputClasses} bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-[var(--color-foreground)] placeholder:text-[var(--color-secondary)] focus:ring-2 focus:ring-white/50`;
        case DesignStyle.MATERIAL3:
            return `${baseInputClasses} bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-transparent rounded-lg placeholder:text-[var(--color-secondary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
        case DesignStyle.GHIBLI:
            return `${baseInputClasses} bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] rounded-xl placeholder:text-[var(--color-secondary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
        case DesignStyle.CYBERPUNK:
            return `${baseInputClasses} bg-black/50 text-[var(--color-primary)] border border-[var(--color-primary)] font-vt323 tracking-wider placeholder:text-[var(--color-secondary)] focus:shadow-[0_0_8px_var(--color-primary)]`;
        case DesignStyle.NEUBRUTALISM:
        default:
            return `${baseInputClasses} bg-[var(--color-background)] text-[var(--color-foreground)] border-2 border-[var(--color-foreground)] placeholder:text-[var(--color-secondary)] focus:bg-white focus:shadow-[3px_3px_0px_var(--color-foreground)]`;
    }
  }
  
  const listBaseClasses = `absolute z-[2000] w-full ${variant === 'booking' ? 'mt-2' : 'mt-1'} max-h-60 overflow-y-auto`;

  const getListClasses = () => {
    switch (design) {
        case DesignStyle.FLAT:
            return `${listBaseClasses} bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-lg shadow-lg`;
        case DesignStyle.GLASSMORPHISM:
            return `${listBaseClasses} bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl`;
        case DesignStyle.MATERIAL3:
            return `${listBaseClasses} mt-2 bg-[var(--color-background)] border border-[var(--color-foreground)]/10 rounded-2xl shadow-xl`;
        case DesignStyle.GHIBLI:
            return `${listBaseClasses} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-xl shadow-lg`;
        case DesignStyle.CYBERPUNK:
            return `${listBaseClasses} bg-black/90 backdrop-blur-sm border border-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)]`;
        case DesignStyle.NEUBRUTALISM:
        default:
            return `${listBaseClasses} bg-[var(--color-background)] border-2 border-[var(--color-foreground)]`;
    }
  }
  
  const getListItemHoverClass = () => {
    switch (design) {
        case DesignStyle.FLAT:
            return "hover:bg-[var(--color-secondary)]";
        case DesignStyle.GLASSMORPHISM:
            return "hover:bg-white/20";
        case DesignStyle.MATERIAL3:
            return "hover:bg-[var(--color-secondary)]";
        case DesignStyle.GHIBLI:
            return "hover:bg-[var(--color-secondary)]";
        case DesignStyle.CYBERPUNK:
            return "hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]";
        case DesignStyle.NEUBRUTALISM:
        default:
            return "hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]";
    }
  }

  const iconSize = size === 'sm' ? 16 : 24;
  const iconLeftPos = size === 'sm' ? 'left-3' : 'left-4';
  const iconRightPos = size === 'sm' ? (variant === 'booking' ? 'right-1' : 'right-3') : (variant === 'booking' ? 'right-1' : 'right-4');

  return (
    <div className="relative w-full" ref={wrapperRef}>
        {label && (
            <label className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider mb-1 block">{label}</label>
        )}
        <div className="relative">
             {variant !== 'booking' && (
                <div className={`absolute ${iconLeftPos} top-1/2 -translate-y-1/2 text-[var(--color-secondary)] pointer-events-none`}>
                    <SearchIcon size={iconSize} />
                </div>
            )}
            <input
                type="text"
                value={query}
                onChange={handleInputChange}
                onFocus={() => !disabled && setIsOpen(true)}
                placeholder={placeholder}
                className={getInputClasses()}
                disabled={disabled}
            />
            {query.length > 0 && !disabled && (
                <button 
                    onClick={handleClearInput} 
                    className={`absolute top-1/2 -translate-y-1/2 text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors ${iconRightPos}`}
                    aria-label="Clear search input"
                >
                    <ClearIcon size={iconSize} />
                </button>
            )}
        </div>
        {isOpen && query.length > 0 && !disabled && (
            <ul className={getListClasses()}>
                {isLoading ? (
                    <li className={`p-3 text-[var(--color-secondary)] ${size === 'sm' ? 'text-sm' : ''}`}>Searching...</li>
                ) : error ? (
                    <li className={`p-3 text-red-500 font-bold ${size === 'sm' ? 'text-sm' : ''}`}>{error}</li>
                ) : results.length > 0 ? (
                    results.map((item, index) => (
                        <li
                            key={index}
                            onClick={() => handleSelect(item)}
                            className={`p-3 text-[var(--color-foreground)] ${getListItemHoverClass()} cursor-pointer font-bold ${size === 'sm' ? 'text-sm' : ''}`}
                        >
                            {displayFn(item)}
                        </li>
                    ))
                ) : (
                    query.length >= 2 && <li className={`p-3 text-[var(--color-secondary)] ${size === 'sm' ? 'text-sm' : ''}`}>No matches found.</li>
                )}
            </ul>
        )}
    </div>
  );
};