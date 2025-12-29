
import React, { useState, useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';
import type { Bus, BusSearchResult } from '../types';
import { SearchableSelect } from './SearchableSelect';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import { findBusRoutes } from '../services/geminiService';

const GridIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"></path>
    </svg>
);

const ListIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"></path>
    </svg>
);


interface BusComparisonProps {
  buses: Bus[];
  trafficFactor: number;
  addBusToSimulation: (busInfo: BusSearchResult) => void;
  favouriteBuses?: Bus[];
  onToggleFavourite?: (bus: Bus) => void;
}

const getTrafficLabel = (factor: number): string => {
    if (factor < 1.5) return 'Light';
    if (factor < 2.0) return 'Moderate';
    return 'Heavy';
};

const OccupancyBar: React.FC<{ occupancy: number }> = ({ occupancy }) => {
    const { design } = useDesign();
    const barCount = 10;
    const filledCount = Math.ceil((occupancy / 100) * barCount);

    const getSegmentClasses = (isFilled: boolean) => {
        const base = "flex-1 h-full";
        
        let filledClass = "";
        if (occupancy < 50) filledClass = "bg-green-500";
        else if (occupancy < 80) filledClass = "bg-orange-400";
        else filledClass = "bg-red-600";
        
        if (design === DesignStyle.CYBERPUNK) {
            if (occupancy < 50) filledClass = "bg-green-400 shadow-[0_0_4px_#34d399]";
            else if (occupancy < 80) filledClass = "bg-yellow-400 shadow-[0_0_4px_#facc15]";
            else filledClass = "bg-red-500 shadow-[0_0_4px_#ef4444]";
        } else if (design === DesignStyle.NEUBRUTALISM && isFilled) {
             filledClass += " border-2 border-[var(--color-foreground)]";
        }

        let emptyClass = "";

        switch (design) {
            case DesignStyle.FLAT:
            case DesignStyle.MATERIAL3:
                emptyClass = "bg-[var(--color-secondary)]";
                break;
            case DesignStyle.GLASSMORPHISM:
                emptyClass = "bg-white/20";
                break;
            case DesignStyle.GHIBLI:
                emptyClass = "bg-[var(--color-secondary)]/50";
                break;
            case DesignStyle.CYBERPUNK:
                emptyClass = "bg-[var(--color-secondary)]/30";
                break;
            default: // Neubrutalism
                emptyClass = "bg-transparent border-2 border-[var(--color-foreground)]";
                break;
        }
        
        let rounding = "";
        if (design === DesignStyle.MATERIAL3) rounding = "rounded-full";
        if (design === DesignStyle.FLAT || design === DesignStyle.GHIBLI) rounding = "rounded-sm";

        return `${base} ${isFilled ? filledClass : emptyClass} ${rounding}`;
    };

    const getContainerClasses = () => {
        const base = "w-full h-8 flex items-center gap-1 p-1";
        switch (design) {
            case DesignStyle.FLAT:
                return `${base} bg-[var(--color-background)] border border-[var(--color-foreground)]/10 rounded-lg`;
            case DesignStyle.MATERIAL3:
                return `${base} bg-[var(--color-background)] rounded-full`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} bg-black/20 rounded-lg`;
            case DesignStyle.GHIBLI:
                return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-lg`;
            case DesignStyle.CYBERPUNK:
                return `${base} bg-black border border-[var(--color-primary)]`;
            default: // Neubrutalism
                return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)]`;
        }
    };

    return (
        <div className={getContainerClasses()}>
            {[...Array(barCount)].map((_, i) => (
                <div
                    key={i}
                    className={getSegmentClasses(i < filledCount)}
                />
            ))}
        </div>
    );
};

const ComparisonCard: React.FC<{
    bus: Bus | null;
    isFavourite: boolean;
    onToggleFavourite: (bus: Bus) => void;
}> = ({ bus, isFavourite, onToggleFavourite }) => {
  const { design } = useDesign();
  const ETA_BAR_MAX_MINS = 20;

  const getCardClasses = () => {
    switch (design) {
        case DesignStyle.FLAT:
            return "flex-1 p-6 bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-lg";
        case DesignStyle.MATERIAL3:
            return "flex-1 p-6 bg-[var(--color-background)] rounded-3xl shadow-lg";
        case DesignStyle.GLASSMORPHISM:
            return "flex-1 p-6 bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg";
        case DesignStyle.GHIBLI:
            return "flex-1 p-6 bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg";
        case DesignStyle.CYBERPUNK:
            return "flex-1 p-6 bg-black/50 border border-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)] scanline-container";
        default:
            return "flex-1 p-6 bg-[var(--color-background)] border-4 border-[var(--color-foreground)]";
    }
  }

  const baseCardClasses = "flex flex-col space-y-6 min-h-[420px]";

  if (!bus) {
    return (
      <div className={`${getCardClasses()} ${baseCardClasses} items-center justify-center`}>
        <p className="text-[var(--color-secondary)] text-2xl font-bold uppercase">Select a Bus</p>
      </div>
    );
  }

  const etaBarWidth = Math.max(0, 100 - (bus.eta / ETA_BAR_MAX_MINS) * 100);

  const getEtaBarWrapperClasses = () => {
    switch (design) {
      case DesignStyle.FLAT:
      case DesignStyle.GHIBLI:
        return "w-full h-3 bg-[var(--color-secondary)] rounded-full mt-2";
      case DesignStyle.MATERIAL3:
        return "w-full h-3 bg-[var(--color-secondary)] rounded-full mt-2";
      case DesignStyle.GLASSMORPHISM:
        return "w-full h-3 bg-white/10 border border-white/20 rounded-full mt-2";
      case DesignStyle.CYBERPUNK:
        return "w-full h-3 bg-[var(--color-secondary)]/30 border border-[var(--color-secondary)] mt-2";
      default:
        return "w-full h-3 bg-[var(--color-secondary)] border border-[var(--color-foreground)] mt-2";
    }
  }

  return (
    <div className={`${getCardClasses()} ${baseCardClasses}`}>
      <div className="text-center">
        <p className="text-[var(--color-foreground)] uppercase tracking-wider">Bus Route</p>
        <h2 className="text-8xl font-black text-[var(--color-primary)] font-vt323 leading-none">{bus.route}</h2>
        <p className="text-[var(--color-foreground)] text-lg font-mono">{bus.id}</p>
      </div>
      <div className="flex-grow space-y-4">
        <div>
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[var(--color-primary)]"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6h6" opacity=".4"></path></svg>
            <div>
              <p className="text-[var(--color-foreground)] uppercase tracking-wider">ETA TO NEXT STOP</p>
              <p className="text-4xl font-bold text-[var(--color-foreground)]">{bus.eta} <span className="text-2xl">MIN</span></p>
            </div>
          </div>
          <div className={getEtaBarWrapperClasses()}>
            <div
              className="h-full bg-[var(--color-primary)] transition-all duration-500 rounded-full"
              style={{ width: `${etaBarWidth}%` }}
            />
          </div>
        </div>
        <div>
           <div className="flex items-center gap-3 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[var(--color-primary)]">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.86 19.33c-.95.53-2.09.84-3.32.84h-5.2c-3.92 0-5.83-2.22-5.83-6.04V9.87c0-3.82 1.9-6.04 5.83-6.04h5.2c3.92 0 5.83 2.22 5.83 6.04M7.44 3.83v16.34"></path>
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.24 7.6h3.21M13.24 12h3.21M13.24 16.4h3.21" opacity=".4"></path>
                </svg>
                <p className="text-[var(--color-foreground)] uppercase tracking-wider">Occupancy: {Math.round(bus.occupancy)}%</p>
           </div>
          <OccupancyBar occupancy={bus.occupancy} />
        </div>
      </div>
      <BrutalistButton 
        onClick={() => onToggleFavourite(bus)} 
        className="w-full flex items-center justify-center gap-2"
        >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isFavourite ? 'currentColor' : 'none'} stroke="currentColor" className="stroke-current">
            <path strokeWidth="1.5" d="M11.25 4.31l.93 1.88c.16.32.47.54.82.59l2.08.3c1.94.28 2.71 2.7.99 4.09l-1.5 1.46c-.26.25-.38.61-.31.96l.35 2.07c.33 1.91-1.69 3.39-3.41 2.45l-1.86-1.03c-.3-.17-.66-.17-.96 0l-1.86 1.03c-1.72.94-3.75-.54-3.41-2.45l.35-2.07c.07-.35-.05-.71-.31-.96L2.27 11.17c-1.72-1.39-.95-3.81.99-4.09l2.08-.3c.35-.05.66-.27.82-.59l.93-1.88c.86-1.74 3.03-1.74 3.89 0z" />
        </svg>
        {isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
      </BrutalistButton>
    </div>
  );
};

const ComparisonListItem: React.FC<{
  bus: Bus;
  isFavourite: boolean;
  onToggleFavourite: (bus: Bus) => void;
}> = ({ bus, isFavourite, onToggleFavourite }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const { design } = useDesign();

    const getItemClasses = () => {
        switch (design) {
            case DesignStyle.FLAT:
                return "bg-[var(--color-secondary)] rounded-lg overflow-hidden";
            case DesignStyle.MATERIAL3:
                return "bg-[var(--color-secondary)] rounded-2xl overflow-hidden";
            case DesignStyle.GLASSMORPHISM:
                return "bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden";
            case DesignStyle.GHIBLI:
                return "bg-[var(--color-secondary)]/50 border border-[var(--color-secondary)] rounded-xl overflow-hidden";
            case DesignStyle.CYBERPUNK:
                return "bg-black/50 border border-[var(--color-primary)] overflow-hidden";
            default:
                return "bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)] overflow-hidden";
        }
    };
    
    const getExpandedDetailsClasses = () => {
        switch (design) {
            case DesignStyle.FLAT:
                return "bg-[var(--color-background)] p-4 border-t border-[var(--color-foreground)]/20";
            case DesignStyle.MATERIAL3:
                return "bg-white/50 p-4 border-t border-[var(--color-primary)]/10";
            case DesignStyle.GLASSMORPHISM:
                return "bg-black/20 p-4 border-t border-white/10";
            case DesignStyle.GHIBLI:
                return "bg-[var(--color-background)] p-4 border-t border-[var(--color-secondary)]";
            case DesignStyle.CYBERPUNK:
                return "bg-black/20 p-4 border-t border-[var(--color-primary)]/50";
            default:
                return "bg-[var(--color-background)] p-4 border-t-2 border-[var(--color-foreground)]";
        }
    };
    
    return (
        <div className={getItemClasses()}>
            <div className="p-3 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-md">
                            <p className="font-bold text-lg">{bus.route}</p>
                        </div>
                        <div>
                            <p className="font-bold text-[var(--color-foreground)]">{bus.id}</p>
                            <p className={`text-sm font-bold ${bus.status === 'Delayed' ? 'text-red-500' : 'text-green-500'}`}>{bus.status}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <p className="text-2xl font-bold text-[var(--color-primary)] text-right">
                            {bus.eta}<span className="text-sm ml-1">min</span>
                        </p>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`text-[var(--color-foreground)] transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </div>
                </div>
            </div>
            {isExpanded && (
                <div className={`${getExpandedDetailsClasses()} space-y-4`}>
                    <div>
                        <p className="text-[var(--color-foreground)] uppercase tracking-wider mb-2">Occupancy: {Math.round(bus.occupancy)}%</p>
                        <OccupancyBar occupancy={bus.occupancy} />
                    </div>
                     <BrutalistButton 
                        onClick={() => onToggleFavourite(bus)} 
                        className="w-full flex items-center justify-center gap-2"
                        >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isFavourite ? 'currentColor' : 'none'} stroke="currentColor" className="stroke-current">
                            <path strokeWidth="1.5" d="M11.25 4.31l.93 1.88c.16.32.47.54.82.59l2.08.3c1.94.28 2.71 2.7.99 4.09l-1.5 1.46c-.26.25-.38.61-.31.96l.35 2.07c.33 1.91-1.69 3.39-3.41 2.45l-1.86-1.03c-.3-.17-.66-.17-.96 0l-1.86 1.03c-1.72.94-3.75-.54-3.41-2.45l.35-2.07c.07-.35-.05-.71-.31-.96L2.27 11.17c-1.72-1.39-.95-3.81.99-4.09l2.08-.3c.35-.05.66-.27.82-.59l.93-1.88c.86-1.74 3.03-1.74 3.89 0z" />
                        </svg>
                        {isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
                    </BrutalistButton>
                </div>
            )}
        </div>
    );
};

export const BusComparison: React.FC<BusComparisonProps> = ({ buses, trafficFactor, addBusToSimulation, favouriteBuses = [], onToggleFavourite }) => {
  const [comparisonCount, setComparisonCount] = useState<number>(2);
  const [customCount, setCustomCount] = useState<string>('');
  const [selectedBusIds, setSelectedBusIds] = useState<(string | null)[]>(() => Array(2).fill(null));
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { design } = useDesign();
  
  const selectedBuses = selectedBusIds.map(id => buses.find(b => b.id === id) || null);

  useEffect(() => {
    const num = parseInt(customCount, 10);
    if (!isNaN(num) && num > 0 && num <= 10) {
      setComparisonCount(num);
    }
  }, [customCount]);

  useEffect(() => {
    setSelectedBusIds(currentIds => {
      if (currentIds.length === comparisonCount) return currentIds;
      const newIds = Array(comparisonCount).fill(null);
      currentIds.slice(0, comparisonCount).forEach((id, i) => {
        newIds[i] = id;
      });
      return newIds;
    });
  }, [comparisonCount]);
  
  const handlePresetClick = (count: number) => {
    setComparisonCount(count);
    setCustomCount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (/^\d*$/.test(value) && value.length <= 2) {
          setCustomCount(value);
      }
  };
  
  const getCustomInputWrapperClasses = () => {
    const isActive = customCount !== '';
    const commonBase = 'flex items-center justify-center h-[46px] transition-all duration-200 ease-in-out group cursor-text';
    
    const styles: Record<DesignStyle, string> = {
      [DesignStyle.FLAT]: `${commonBase} uppercase tracking-wider rounded-md pl-3 pr-4 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-secondary)] text-[var(--color-foreground)]'}`,
      [DesignStyle.GLASSMORPHISM]: `${commonBase} uppercase tracking-wider rounded-xl shadow-lg backdrop-blur-lg transition-colors pl-3 pr-4 text-[var(--color-foreground)] ${isActive ? 'bg-white/20 border border-white/30' : 'bg-white/10 border border-white/20'}`,
      [DesignStyle.MATERIAL3]: `${commonBase} normal-case font-semibold tracking-normal rounded-full transition-shadow, transform pl-3 pr-4 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm' : 'bg-[var(--color-secondary)] text-[var(--color-primary)]'}`,
      [DesignStyle.GHIBLI]: `${commonBase} normal-case tracking-normal rounded-xl pl-3 pr-4 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm' : 'bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)]'}`,
      [DesignStyle.CYBERPUNK]: `${commonBase} uppercase font-vt323 tracking-widest border border-[var(--color-primary)] pl-3 pr-4 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[0_0_8px_var(--color-primary)]' : 'bg-transparent text-[var(--color-primary)]'}`,
      [DesignStyle.NEUBRUTALISM]: `${commonBase} uppercase tracking-wider border-2 border-[var(--color-foreground)] pl-3 pr-4 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[3px_3px_0px_var(--color-foreground)]' : 'bg-transparent text-[var(--color-foreground)]'}`,
    };
    return styles[design] || styles[DesignStyle.NEUBRUTALISM];
  };

  const getCustomInputClasses = () => {
    const isActive = customCount !== '';
    const base = 'w-12 text-center font-bold text-lg bg-transparent focus:outline-none appearance-none m-0 p-0';
    
    const styles: Record<DesignStyle, string> = {
      [DesignStyle.NEUBRUTALISM]: `${base} ${isActive ? 'text-[var(--color-text-on-primary)] placeholder:text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50'}`,
      [DesignStyle.FLAT]: `${base} ${isActive ? 'text-[var(--color-text-on-primary)] placeholder:text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50'}`,
      [DesignStyle.GLASSMORPHISM]: `${base} text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50`,
      [DesignStyle.MATERIAL3]: `${base} ${isActive ? 'text-[var(--color-text-on-primary)] placeholder:text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-primary)] placeholder:text-[var(--color-primary)]/50'}`,
      [DesignStyle.GHIBLI]: `${base} ${isActive ? 'text-[var(--color-text-on-primary)] placeholder:text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50'}`,
      [DesignStyle.CYBERPUNK]: `${base} font-vt323 ${isActive ? 'text-[var(--color-text-on-primary)] placeholder:text-[var(--color-text-on-primary)]/70' : 'text-[var(--color-primary)] placeholder:text-[var(--color-primary)]/50'}`,
    };
    return styles[design] || styles[DesignStyle.NEUBRUTALISM];
  };

  const handleSelectBus = (busInfo: BusSearchResult, index: number) => {
    addBusToSimulation(busInfo);
    setSelectedBusIds(current => {
      const newIds = [...current];
      newIds[index] = busInfo.id;
      return newIds;
    });
  };

  const handleClearBus = (index: number) => {
    setSelectedBusIds(current => {
      const newIds = [...current];
      newIds[index] = null;
      return newIds;
    });
  };

  const handleSelectFromFavourites = async (favBus: Bus) => {
    const emptyIndex = selectedBusIds.findIndex(id => id === null);
    if (emptyIndex !== -1) {
      setSelectedBusIds(current => {
          const newIds = [...current];
          newIds[emptyIndex] = favBus.id;
          return newIds;
      });
    }
  };

  const isBusFavourite = (bus: Bus | null): boolean => {
    if (!bus) return false;
    return favouriteBuses.some(fav => fav.id === bus.id);
  };

  const displayBus = (bus: Bus) => `${bus.route} (${bus.firstStop} - ${bus.lastStop})`;

  const getFooterClasses = () => {
    switch(design) {
        case DesignStyle.FLAT:
            return "bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-foreground)]/20 rounded-md";
        case DesignStyle.MATERIAL3:
            return "bg-[var(--color-secondary)] text-[var(--color-foreground)] rounded-2xl";
        case DesignStyle.GLASSMORPHISM:
            return "bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl text-[var(--color-foreground)]";
        case DesignStyle.GHIBLI:
            return "bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] rounded-xl";
        case DesignStyle.CYBERPUNK:
            return "bg-black/50 text-[var(--color-foreground)] border-t-2 border-[var(--color-primary)]";
        default:
            return "bg-[var(--color-background)] text-[var(--color-foreground)] border-2 border-[var(--color-foreground)]";
    }
  }

  const getTopSectionContainerClasses = () => {
    switch(design) {
        case DesignStyle.FLAT:
            return "bg-[var(--color-secondary)] p-4 rounded-lg space-y-4";
        case DesignStyle.MATERIAL3:
            return "bg-[var(--color-background)] p-4 rounded-2xl shadow-lg space-y-4";
        case DesignStyle.GLASSMORPHISM:
            return "bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl p-4 space-y-4";
        case DesignStyle.GHIBLI:
            return "bg-[var(--color-background)] p-4 border border-[var(--color-secondary)] rounded-2xl shadow-lg space-y-4";
        case DesignStyle.CYBERPUNK:
            return "bg-black/50 p-4 border border-[var(--color-primary)] space-y-4 scanline-container";
        default:
            return "bg-[var(--color-secondary)] p-4 border-4 border-[var(--color-foreground)] space-y-4";
    }
  }
  
  const viewButtonClasses = `!p-3 ${design === DesignStyle.MATERIAL3 ? '!rounded-2xl' : ''}`;
  
  const allSlotsFull = selectedBusIds.every(id => id !== null);

  return (
    <div className="p-4 flex-grow flex flex-col overflow-y-auto">
        <div className={getTopSectionContainerClasses()}>
            <div className="flex items-center justify-center gap-2 flex-wrap">
                 <BrutalistButton isActive={comparisonCount === 2 && customCount === ''} onClick={() => handlePresetClick(2)}>Compare 2</BrutalistButton>
                 <BrutalistButton isActive={comparisonCount === 3 && customCount === ''} onClick={() => handlePresetClick(3)}>Compare 3</BrutalistButton>
                 <BrutalistButton isActive={comparisonCount === 4 && customCount === ''} onClick={() => handlePresetClick(4)}>Compare 4</BrutalistButton>
                 <div className={getCustomInputWrapperClasses()}>
                    <input
                        type="text"
                        value={customCount}
                        onChange={handleCustomChange}
                        placeholder="Custom"
                        className={getCustomInputClasses()}
                    />
                    <span className="ml-2 font-bold">Buses</span>
                </div>
            </div>

            <div className="flex justify-between items-center">
                 <div className="flex items-center gap-2">
                    <BrutalistButton onClick={() => setViewMode('grid')} isActive={viewMode === 'grid'} className={viewButtonClasses} aria-label="Grid View">
                        <GridIcon />
                    </BrutalistButton>
                    <BrutalistButton onClick={() => setViewMode('list')} isActive={viewMode === 'list'} className={viewButtonClasses} aria-label="List View">
                        <ListIcon />
                    </BrutalistButton>
                 </div>
                 {favouriteBuses.length > 0 && (
                     <div className="flex flex-wrap gap-2 justify-end">
                        {favouriteBuses.map(favBus => (
                            <BrutalistButton 
                                key={favBus.id}
                                onClick={() => handleSelectFromFavourites(favBus)}
                                disabled={allSlotsFull || selectedBusIds.includes(favBus.id)}
                                className="!px-3 !py-1 flex items-center gap-1 text-sm disabled:opacity-50"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27l-4.15 2.51c-.76.46-1.68-.22-1.49-1.08l1.08-4.72-3.8-3.22c-.65-.55-.29-1.6.59-1.61l4.8-.41 1.94-4.52c.38-.88 1.51-.88 1.89 0l1.94 4.52 4.8.41c.88.01 1.24 1.06.59 1.61l-3.8 3.22 1.08 4.72c.19.86-1.73 1.54-2.49 1.08L12 17.27z"></path></svg>
                                {favBus.route}
                            </BrutalistButton>
                        ))}
                    </div>
                 )}
            </div>
        </div>
        
        <div className="flex-grow mt-4 pr-2">
            {viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {Array.from({ length: comparisonCount }).map((_, index) => (
                        <div className="flex flex-col space-y-4" key={index}>
                            <SearchableSelect<BusSearchResult>
                                displayFn={(bus) => `${bus.route} (${bus.firstStop} - ${bus.lastStop})`}
                                placeholder={`Search for Bus ${index + 1}`}
                                onSearch={findBusRoutes}
                                onSelect={(busInfo) => handleSelectBus(busInfo, index)}
                                onClear={() => handleClearBus(index)}
                                initialValue={selectedBuses[index] ? displayBus(selectedBuses[index] as Bus) : ''}
                            />
                            <ComparisonCard
                                bus={selectedBuses[index]}
                                isFavourite={isBusFavourite(selectedBuses[index])}
                                onToggleFavourite={onToggleFavourite || (() => {})}
                            />
                        </div>
                    ))}
                </div>
            )}
            {viewMode === 'list' && (
                <div className="space-y-4">
                    {selectedBuses.map((bus, index) => (
                        <div key={index}>
                            {bus ? (
                                <ComparisonListItem 
                                    bus={bus} 
                                    isFavourite={isBusFavourite(bus)}
                                    onToggleFavourite={onToggleFavourite || (() => {})}
                                />
                            ) : (
                                <SearchableSelect<BusSearchResult>
                                    displayFn={(bus) => `${bus.route} (${bus.firstStop} - ${bus.lastStop})`}
                                    placeholder={`Search for Bus ${index + 1}`}
                                    onSearch={findBusRoutes}
                                    onSelect={(busInfo) => handleSelectBus(busInfo, index)}
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
        
        <footer className={`mt-4 p-4 text-center font-bold text-lg ${getFooterClasses()} flex-shrink-0`}>
          Current Traffic: <span className="text-[var(--color-primary)]">{getTrafficLabel(trafficFactor)}</span> (Factor: {trafficFactor.toFixed(2)})
        </footer>
    </div>
  );
};
