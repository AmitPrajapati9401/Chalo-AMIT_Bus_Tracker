
import React from 'react';
import { Bus, DesignStyle } from '../types';
import { useDesign } from '../contexts/DesignContext';

interface FavouriteBusCardProps {
  bus: Bus;
  currentBus?: Bus; // Optional live data override
  onClick: () => void;
}

export const FavouriteBusCard: React.FC<FavouriteBusCardProps> = ({ 
  bus, 
  currentBus, 
  onClick
}) => {
  const { design } = useDesign();

  const getCardClasses = () => {
    const base = "p-3 flex items-center gap-3 cursor-pointer transition-all duration-200 group w-full";
    
    switch(design) {
        case DesignStyle.NEUBRUTALISM:
            return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)] shadow-[3px_3px_0px_var(--color-foreground)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_var(--color-foreground)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_var(--color-foreground)]`;
        case DesignStyle.MATERIAL3:
            return `${base} bg-[var(--color-secondary)]/30 rounded-2xl hover:bg-[var(--color-secondary)]/50 shadow-sm`;
        case DesignStyle.GLASSMORPHISM:
            return `${base} bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20`;
        case DesignStyle.CYBERPUNK:
            return `${base} bg-black/60 border border-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)]`;
        default:
            return `${base} bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-lg hover:bg-[var(--color-secondary)]/20 hover:shadow-md`;
    }
  };

  const getBadgeClasses = () => {
    const base = "w-12 h-12 flex items-center justify-center font-black text-lg flex-shrink-0 transition-transform group-hover:scale-105";
    switch(design) {
        case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-2 border-[var(--color-foreground)]`;
        case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] text-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)]`;
        case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-xl`;
        default: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-md shadow-sm`;
    }
  };

  // Use live data if available, else fallback to static bus data
  const displayStatus = currentBus?.status || bus.status || 'Scheduled';
  const displayEta = currentBus?.eta || bus.eta;

  const isDelayed = displayStatus === 'Delayed';
  const statusColor = isDelayed ? 'text-red-500' : 'text-green-500';

  return (
    <div onClick={onClick} className={getCardClasses()}>
      {/* Route Badge */}
      <div className={getBadgeClasses()}>
        {bus.route}
      </div>

      {/* Info Column */}
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center gap-1 text-[var(--color-foreground)] font-bold truncate leading-tight text-sm">
          <span className="truncate">{bus.firstStop}</span>
          <span className="text-[var(--color-foreground)]/50 mx-0.5">→</span>
          <span className="truncate">{bus.lastStop}</span>
        </div>
        
        <p className={`text-xs font-bold mt-1 uppercase tracking-wide flex items-center gap-1.5 ${statusColor}`}>
          <span className={`w-2 h-2 rounded-full ${isDelayed ? 'bg-red-500' : 'bg-green-500'} animate-pulse`} />
          {displayStatus}
          {displayEta !== undefined && (
            <span className="text-[var(--color-foreground)]/60 ml-1 font-medium normal-case">
              • {displayEta} min away
            </span>
          )}
        </p>
      </div>

      {/* Chevron / Action Icon */}
      <div className="opacity-0 group-hover:opacity-50 transition-opacity text-[var(--color-foreground)]">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </div>
    </div>
  );
};
