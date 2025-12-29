
import React, { useState, useMemo } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, Bus, BusStop } from '../types';

interface BusStopsViewProps {
    buses: Bus[]; // Live bus data
    busStops: BusStop[]; // List of stops for this route
    favouriteStops: string[]; // Array of IDs
    onToggleFavourite: (stopId: string) => void;
    onBack: () => void;
    routeName: string;
    routeDest: string;
    frequency: string;
}

// --- Icons ---
const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={filled ? "text-yellow-400" : "text-gray-300"}>
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);

const BusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /><line x1="3" y1="12" x2="21" y2="12" /></svg>
);

export const BusStopsView: React.FC<BusStopsViewProps> = ({ 
    buses, 
    busStops, 
    favouriteStops, 
    onToggleFavourite,
    onBack,
    routeName,
    routeDest,
    frequency
}) => {
    const { design } = useDesign();
    const [searchQuery, setSearchQuery] = useState('');
    
    // Filter logic
    const filteredStops = useMemo(() => {
        return busStops.map((stop, index) => ({...stop, originalIndex: index})).filter(stop => 
            stop.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [busStops, searchQuery]);

    // Map live bus positions to stop indices
    const liveBusIndices = useMemo(() => {
        const indices = new Set<number>();
        buses.forEach(bus => {
            if (bus.currentTargetIndex >= 0 && bus.currentTargetIndex < busStops.length) {
                indices.add(bus.currentTargetIndex);
            }
        });
        return indices;
    }, [buses, busStops]);

    const getStyles = () => {
        const isNeubrutalism = design === DesignStyle.NEUBRUTALISM;
        const isCyberpunk = design === DesignStyle.CYBERPUNK;
        const isGhibli = design === DesignStyle.GHIBLI;
        
        return {
            container: (() => {
                if (isNeubrutalism) return 'bg-white text-black';
                if (isCyberpunk) return 'bg-black text-[var(--color-primary)]';
                if (isGhibli) return 'bg-[#f4f1ea] text-[#4a4441]';
                return 'bg-[var(--color-background)] text-[var(--color-foreground)]';
            })(),
            
            // Header Section
            header: (() => {
                if (isNeubrutalism) return "bg-[#FFB700] border-b-4 border-black px-5 py-6 relative z-20"; 
                if (isGhibli) return "bg-[#e8e4d9] border-b border-[#d4c8be] px-5 py-6 shadow-sm";
                if (isCyberpunk) return "bg-black border-b border-[var(--color-primary)] px-5 py-6 shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)]";
                return "bg-[var(--color-background)] border-b border-[var(--color-foreground)]/10 px-5 py-6";
            })(),

            backButton: (() => {
                if (isNeubrutalism) return "p-2 bg-black text-white hover:bg-gray-800 transition-colors mr-2";
                return "p-1 hover:opacity-60 transition-opacity mr-2";
            })(),

            routeTitle: (() => {
                if (isNeubrutalism) return "text-7xl font-black font-sans tracking-tighter leading-[0.8] mb-1";
                if (isGhibli) return "text-5xl font-bold tracking-tight font-serif text-[#2c2c2c]";
                return "text-5xl font-black font-vt323 tracking-wide";
            })(),

            destinationTag: (() => {
                if (isNeubrutalism) return "bg-black text-white px-3 py-1 text-lg font-bold transform -skew-x-12 inline-block";
                if (isGhibli) return "text-[#5a8a7c] font-bold text-lg italic";
                if (isCyberpunk) return "text-[var(--color-primary)] border border-[var(--color-primary)] px-2 py-0.5 text-sm uppercase tracking-widest";
                return "font-bold text-lg opacity-80";
            })(),

            searchBar: (() => {
                if (isNeubrutalism) return "relative h-12 flex items-center bg-white border-2 border-black shadow-[4px_4px_0_black] mt-6";
                if (isGhibli) return "relative h-12 flex items-center bg-white/60 border border-[#d4c8be] rounded-xl mt-6 px-2";
                if (isCyberpunk) return "relative h-10 flex items-center bg-black border border-[var(--color-primary)] mt-6 text-[var(--color-primary)]";
                return "relative h-12 flex items-center bg-[var(--color-secondary)]/20 rounded-lg mt-6 px-2";
            })(),

            // Timeline
            trackLine: (() => {
                if (isNeubrutalism) return "absolute left-[3.5rem] top-0 bottom-0 w-[4px] bg-black z-0";
                if (isGhibli) return "absolute left-[3.5rem] top-0 bottom-0 w-[2px] bg-[#d4c8be] z-0";
                if (isCyberpunk) return "absolute left-[3.5rem] top-0 bottom-0 w-[2px] bg-[var(--color-primary)]/30 z-0";
                return "absolute left-[3.5rem] top-0 bottom-0 w-[2px] bg-[var(--color-foreground)]/10 z-0";
            })(),

            // Node (Dot)
            node: (hasBus: boolean) => {
                const base = "relative z-10 flex items-center justify-center transition-all duration-300";
                if (isNeubrutalism) {
                    return `${base} w-4 h-4 border-2 border-black bg-white ${hasBus ? '!bg-black scale-125' : ''}`;
                }
                if (isGhibli) {
                    return `${base} w-3 h-3 rounded-full bg-[#f4f1ea] border-2 border-[#d4c8be] ${hasBus ? '!bg-[#e66b5b] !border-[#e66b5b] scale-125 shadow-md' : ''}`;
                }
                if (isCyberpunk) {
                    return `${base} w-3 h-3 bg-black border border-[var(--color-primary)] ${hasBus ? '!bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]' : ''}`;
                }
                return `${base} w-3 h-3 rounded-full bg-[var(--color-background)] border-2 border-[var(--color-foreground)] ${hasBus ? '!bg-[var(--color-primary)] !border-[var(--color-primary)] scale-125' : 'opacity-50'}`;
            },

            // Cards
            card: (() => {
                const base = "p-3 pl-4 relative flex flex-col justify-center min-h-[4.5rem] transition-all";
                if (isNeubrutalism) return `${base} bg-white border-2 border-black shadow-[4px_4px_0_black] mb-3 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`;
                if (isGhibli) return `${base} bg-white rounded-xl shadow-sm border border-[#e8e4d9] mb-2 hover:shadow-md hover:border-[#d4c8be]`;
                if (isCyberpunk) return `${base} bg-black/80 border border-[var(--color-primary)]/50 mb-2 hover:border-[var(--color-primary)] hover:shadow-[0_0_10px_var(--color-primary)]`;
                return `${base} bg-[var(--color-background)] border border-[var(--color-foreground)]/10 rounded-lg mb-2 shadow-sm`;
            })(),

            liveBadge: (() => {
                if (isNeubrutalism) return "bg-[#FF4444] text-white px-2 py-0.5 text-[10px] font-bold font-sans uppercase border-2 border-black inline-block mb-1 transform -rotate-2";
                if (isGhibli) return "bg-[#e66b5b] text-white px-2 py-0.5 text-[10px] font-bold uppercase rounded-full mb-1 inline-block shadow-sm";
                if (isCyberpunk) return "bg-[var(--color-primary)] text-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest mb-1 inline-block shadow-[0_0_5px_var(--color-primary)]";
                return "bg-red-500 text-white px-2 py-0.5 text-[10px] font-bold uppercase rounded mb-1 inline-block";
            })(),

            busIconWrapper: (() => {
                if (isNeubrutalism) return "absolute -top-6 -translate-x-[0.5px] z-20 flex items-center justify-center w-10 h-10 bg-[#FF4444] border-2 border-black text-white shadow-[2px_2px_0_black]";
                if (isGhibli) return "absolute -top-5 -translate-x-[0.5px] z-20 flex items-center justify-center w-8 h-8 bg-[#e66b5b] text-white rounded-full shadow-lg animate-bounce";
                if (isCyberpunk) return "absolute -top-5 -translate-x-[0.5px] z-20 flex items-center justify-center w-8 h-8 bg-black border border-[var(--color-primary)] text-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]";
                return "absolute -top-5 -translate-x-[0.5px] z-20 flex items-center justify-center w-8 h-8 bg-red-500 text-white rounded-full shadow-md animate-bounce";
            })()
        };
    };

    const styles = getStyles();

    return (
        <div className={`flex flex-col h-full min-h-0 overflow-hidden ${styles.container}`}>
            
            {/* 1. Header Section */}
            <div className={styles.header}>
                <div className="flex flex-col">
                    <div className="flex justify-between items-start w-full">
                        <div className="flex items-start">
                            <button onClick={onBack} className={styles.backButton}>
                                <BackIcon />
                            </button>
                            <div>
                                <h1 className={styles.routeTitle}>{routeName}</h1>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold uppercase opacity-60 tracking-widest">TO</span>
                                    <span className={styles.destinationTag}>{routeDest}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">FREQ</p>
                            <p className="font-bold text-xl leading-none">{frequency}</p>
                        </div>
                    </div>

                    {/* Search */}
                    <div className={styles.searchBar}>
                        <div className="absolute left-3 opacity-40 pointer-events-none"><SearchIcon /></div>
                        <input 
                            type="text"
                            placeholder="Search stops..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="w-full h-full pl-10 pr-4 bg-transparent outline-none font-bold text-lg placeholder:text-current placeholder:opacity-40"
                        />
                    </div>
                </div>
            </div>

            {/* 2. Timeline Section */}
            <div className="flex-grow overflow-y-auto relative bg-opacity-50 custom-scrollbar">
                <div className="px-4 py-6 pb-24">
                    <div className="max-w-2xl mx-auto relative">
                        {/* The Vertical Track Line */}
                        <div className={styles.trackLine}></div>

                        {filteredStops.map((stop, renderIdx) => {
                            const isFav = favouriteStops.includes(stop.id);
                            const idx = stop.originalIndex;
                            const hasLiveBus = liveBusIndices.has(idx);
                            // Mock ETA based on index relative to first visible stop for demo
                            const eta = renderIdx === 0 ? 'NOW' : `${renderIdx * 3 + 2} min`;
                            const etaValue = renderIdx === 0 ? 'NOW' : `${renderIdx * 3 + 2}`;
                            const etaUnit = renderIdx === 0 ? '' : 'MIN';

                            return (
                                <div key={stop.id} className="flex items-stretch mb-2 relative z-10 group min-h-[5.5rem]">
                                    
                                    {/* Col 1: Time */}
                                    <div className="w-[3.5rem] flex flex-col items-end pt-5 pr-4 text-right flex-shrink-0">
                                        <span className={`font-bold leading-none ${design === DesignStyle.NEUBRUTALISM ? 'font-sans text-2xl' : 'text-xl font-mono'}`}>
                                            {etaValue}
                                        </span>
                                        <span className="text-[9px] font-black opacity-40 uppercase tracking-wider">{etaUnit}</span>
                                    </div>

                                    {/* Col 2: Node / Bus Indicator */}
                                    <div className="relative w-0 flex flex-col items-center flex-shrink-0">
                                        <div className="absolute top-7 flex items-center justify-center">
                                            <div className={styles.node(hasLiveBus)}></div>
                                            {hasLiveBus && (
                                                <div className={styles.busIconWrapper}>
                                                    <BusIcon />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Col 3: Stop Card */}
                                    <div className="flex-1 pl-6">
                                        <div className={styles.card}>
                                            {hasLiveBus && <div className="absolute -top-3 left-4 z-30"><span className={styles.liveBadge}>LIVE BUS</span></div>}
                                            
                                            <div className="flex justify-between items-center">
                                                <div className="min-w-0 pr-2 flex-1">
                                                    <h3 className={`font-bold text-lg leading-tight truncate ${design === DesignStyle.GHIBLI ? 'text-[#4a4441]' : ''}`}>{stop.name}</h3>
                                                    <p className="text-[10px] opacity-50 font-mono mt-1 uppercase tracking-wider">ID: {stop.id.split('-').pop()}</p>
                                                </div>
                                                <button 
                                                    onClick={() => onToggleFavourite(stop.id)}
                                                    className="p-2 -mr-2 rounded-full hover:bg-black/5 transition-colors"
                                                >
                                                    <StarIcon filled={isFav} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};
