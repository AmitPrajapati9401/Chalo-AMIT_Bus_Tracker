
import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { Bus, BusStop, FavoriteStop, View, StopDetails, StopRoute, BusSearchResult, BusDetails, Source, RouteRecommendation, CommunityReport } from '../types';
import { SearchableSelect } from './SearchableSelect';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { getStopDetails, findBusRoutes, getBusDetails as getBusDetailsFromApi, getRouteRecommendations, getAccessibilityInfo, getPredictedOccupancy } from '../services/geminiService';
import { StyledCheckbox } from './StyledCheckbox';
import { DatePicker } from './DatePicker';
import { DetailedTrackView } from './DetailedTrackView';

// Since Leaflet is loaded from a CDN, we declare it to satisfy TypeScript
declare const L: any;

// --- Icons ---
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const PoleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="10" y="2" width="4" height="20"></rect><rect x="6" y="4" width="12" height="6" rx="1"></rect></svg>;
const BusFrontIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"></rect><circle cx="7" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle><path d="M5 12h14"></path></svg>;
const ArrowRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;
const HeartIcon = ({ filled }: { filled: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;

// --- Types specific to this view ---
interface StopPoleCandidate {
    id: string;
    baseId: string;
    name: string;
    direction: 'UP' | 'DOWN';
    routesCount: number;
    nextBus: string;
}

// --- Sub-Components ---

const StopCandidateCard: React.FC<{ candidate: StopPoleCandidate, onClick: () => void }> = ({ candidate, onClick }) => {
    const { design } = useDesign();
    
    const getCardClasses = () => {
        const base = "p-5 flex flex-col justify-between min-h-[160px] cursor-pointer group transition-all duration-300 relative overflow-hidden";
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[6px_6px_0px_var(--color-foreground)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_var(--color-foreground)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_var(--color-foreground)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/20`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/80 border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)] hover:bg-[var(--color-primary)]/10`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/30 rounded-3xl hover:shadow-lg`;
            default: return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)]/20 rounded-xl hover:border-[var(--color-primary)] hover:shadow-md`;
        }
    }

    return (
        <div onClick={onClick} className={getCardClasses()}>
            <div className="flex justify-between items-start">
                <div className={`p-2 rounded-full ${design === DesignStyle.CYBERPUNK ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/20' : 'text-[var(--color-foreground)] bg-[var(--color-secondary)]/30'}`}>
                    <PoleIcon />
                </div>
                <span className="font-mono text-xs font-bold opacity-60 uppercase tracking-wider">ID: {candidate.id}</span>
            </div>
            
            <div>
                <h3 className="font-black text-xl leading-tight mb-1 line-clamp-2">{candidate.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${candidate.direction === 'UP' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                        {candidate.direction} Direction
                    </span>
                    <span className="text-[10px] font-bold opacity-60">{candidate.routesCount} Routes</span>
                </div>
            </div>
            
            <div className="absolute bottom-0 right-0 p-2 opacity-10 group-hover:opacity-20 transform rotate-12 scale-150 transition-opacity">
                <BusFrontIcon />
            </div>
        </div>
    );
};

const RouteArrivalCard: React.FC<{ routeNo: string; dest: string; eta: number; onClick: () => void; isExpanded: boolean }> = ({ routeNo, dest, eta, onClick, isExpanded }) => {
    const { design } = useDesign();
    
    const getCardClasses = () => {
        const base = `p-4 cursor-pointer transition-all duration-300 flex flex-col justify-between ${isExpanded ? 'ring-2 ring-[var(--color-primary)]' : ''}`;
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] text-[var(--color-primary)]`;
            default: return `${base} bg-[var(--color-background)] rounded-xl border border-[var(--color-foreground)]/10 shadow-sm hover:shadow-md`;
        }
    }

    return (
        <div onClick={onClick} className={getCardClasses()}>
            <div className="flex justify-between items-center mb-2">
                <div className={`px-3 py-1 rounded-md font-black text-lg ${design === DesignStyle.NEUBRUTALISM ? 'bg-[var(--color-foreground)] text-[var(--color-background)]' : 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]'}`}>
                    {routeNo}
                </div>
                <div className="animate-pulse flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="font-mono font-bold">{eta} min</span>
                </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-bold opacity-80">
                <span>To</span>
                <ArrowRightIcon />
                <span className="truncate">{dest}</span>
            </div>
        </div>
    );
};

const VerticalTimeline: React.FC<{ busId: string; stops: string[] }> = ({ busId, stops }) => {
    const { design } = useDesign();
    const currentStopIndex = 2; // Mock current position

    return (
        <div className="p-4 mt-2 relative">
             {/* Vertical Line */}
            <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-[var(--color-foreground)]/20"></div>

            {stops.map((stop, idx) => {
                const isPast = idx < currentStopIndex;
                const isCurrent = idx === currentStopIndex;
                
                return (
                    <div key={idx} className="relative flex items-center gap-4 mb-4 last:mb-0 group">
                        {/* Node */}
                        <div className={`
                            relative z-10 w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-300
                            ${isCurrent 
                                ? 'bg-[var(--color-primary)] border-[var(--color-primary)] scale-110 shadow-[0_0_10px_var(--color-primary)]' 
                                : isPast 
                                    ? 'bg-[var(--color-foreground)] border-[var(--color-foreground)]' 
                                    : 'bg-[var(--color-background)] border-[var(--color-foreground)]/30'
                            }
                        `}>
                            {isCurrent && <div className="w-2 h-2 bg-[var(--color-text-on-primary)] rounded-full animate-ping" />}
                        </div>

                        {/* Content Box */}
                        <div className={`
                            flex-1 p-3 rounded-xl border transition-all
                            ${isCurrent 
                                ? 'bg-[var(--color-secondary)]/20 border-[var(--color-primary)]/50 shadow-sm translate-x-1' 
                                : 'bg-[var(--color-background)] border-[var(--color-foreground)]/10 hover:border-[var(--color-foreground)]/30'
                            }
                        `}>
                            <div className="flex justify-between items-baseline">
                                <span className={`font-bold text-sm ${isCurrent ? 'text-[var(--color-primary)]' : 'text-[var(--color-foreground)]'}`}>
                                    {stop}
                                </span>
                                <span className="text-[10px] font-mono opacity-50 font-bold">
                                    {10 + idx * 3} min
                                </span>
                            </div>
                            {isCurrent && (
                                <div className="flex items-center gap-1 mt-1 text-[10px] font-black uppercase tracking-wider text-[var(--color-primary)]">
                                    <span className="animate-pulse">●</span> Live Position
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

// --- Main Explorer Component ---

interface ExploreViewProps {
  buses: Bus[];
  busStops: BusStop[];
  routeDefinitions: Record<string, string[]>;
  timePerSegment: number;
  trafficFactor: number;
  setActiveView: (view: View) => void;
  addBusToSimulation: (busInfo: BusSearchResult) => void;
  onReportSubmit: (busId: string, report: { type: string; message: string }) => void;
  favouriteStops: FavoriteStop[];
  onToggleFavouriteStop: (stop: FavoriteStop) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({ busStops, routeDefinitions, buses, favouriteStops, onToggleFavouriteStop }) => {
    const { design } = useDesign();
    
    // Stages: 'SEARCH' -> 'CANDIDATES' -> 'DETAILS'
    const [stage, setStage] = useState<'SEARCH' | 'CANDIDATES' | 'DETAILS'>('SEARCH');
    
    const [searchQuery, setSearchQuery] = useState('');
    const [candidates, setCandidates] = useState<StopPoleCandidate[]>([]);
    const [selectedCandidate, setSelectedCandidate] = useState<StopPoleCandidate | null>(null);
    const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);
    
    // Derived state for favourite check
    const isFavourite = selectedCandidate ? favouriteStops.some(s => s.id === selectedCandidate.id) : false;

    // Handlers
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    };

    const executeSearch = () => {
        if (!searchQuery.trim()) return;

        // Mock Logic: Create duplicates to simulate different poles/directions based on query
        const foundStops = busStops.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const generatedCandidates: StopPoleCandidate[] = [];
        
        foundStops.forEach(stop => {
            // Generate an "UP" pole
            generatedCandidates.push({
                id: `${stop.id.split('-').pop()}-UP`, // Mock ID logic
                baseId: stop.id,
                name: stop.name,
                direction: 'UP',
                routesCount: Math.floor(Math.random() * 5) + 2,
                nextBus: '356 LTD'
            });
            // Generate a "DOWN" pole
            generatedCandidates.push({
                id: `${stop.id.split('-').pop()}-DN`, // Mock ID logic
                baseId: stop.id,
                name: stop.name,
                direction: 'DOWN',
                routesCount: Math.floor(Math.random() * 5) + 2,
                nextBus: 'C-505'
            });
        });

        setCandidates(generatedCandidates);
        setStage(generatedCandidates.length > 0 ? 'CANDIDATES' : 'SEARCH');
    };

    const handleSelectCandidate = (candidate: StopPoleCandidate) => {
        setSelectedCandidate(candidate);
        setStage('DETAILS');
        setSelectedRouteId(null);
    };

    const handleBack = () => {
        if (stage === 'DETAILS') {
            setStage('CANDIDATES');
            setSelectedCandidate(null);
        } else if (stage === 'CANDIDATES') {
            setStage('SEARCH');
            setCandidates([]);
            setSearchQuery('');
        }
    };

    const toggleFavourite = () => {
        if (selectedCandidate) {
            onToggleFavouriteStop({
                id: selectedCandidate.id,
                name: selectedCandidate.name,
                routes: [selectedCandidate.nextBus] // Mock route
            });
        }
    };

    // Mock Data for the Details View based on selection
    const stopRoutes = useMemo(() => {
        if (!selectedCandidate) return [];
        // Find routes that actually go through the base stop ID
        const relevantRoutes = (Object.entries(routeDefinitions) as [string, string[]][])
            .filter(([_, path]) => path.includes(selectedCandidate.baseId))
            .map(([routeId, path]) => {
                const lastStopId = path[path.length - 1];
                const destStop = busStops.find(s => s.id === lastStopId);
                return {
                    routeId,
                    routeNo: routeId.split('-')[0] + (routeId.includes('LTD') ? ' LTD' : ''), // Mock Display Name parsing
                    dest: destStop?.name || 'Unknown',
                    eta: Math.floor(Math.random() * 15) + 1, // Mock ETA
                    stops: path.map(id => busStops.find(s => s.id === id)?.name || id) // Full path names
                };
            });
        
        return relevantRoutes.length > 0 ? relevantRoutes : [
            // Fallback mock if no routes match (for data resilience)
            { routeId: 'mock-1', routeNo: '356 LTD', dest: 'Chembur Colony', eta: 5, stops: ['Stop A', 'Stop B', 'Stop C', 'Stop D', 'Stop E', 'Stop F'] },
            { routeId: 'mock-2', routeNo: 'C-505', dest: 'CBD Belapur', eta: 12, stops: ['Stop X', 'Stop Y', 'Stop Z', 'Stop Alpha'] }
        ];
    }, [selectedCandidate, routeDefinitions, busStops]);


    // --- Render Helpers ---

    const getSearchContainerClasses = () => {
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return "bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)] p-8 shadow-[8px_8px_0px_var(--color-foreground)]";
            case DesignStyle.CYBERPUNK: return "bg-black border border-[var(--color-primary)] p-8 shadow-[0_0_20px_var(--color-primary)]";
            default: return "bg-[var(--color-background)] p-8 rounded-3xl shadow-xl border border-[var(--color-foreground)]/10";
        }
    }

    const getInputClasses = () => {
        const base = "w-full p-4 text-xl font-bold outline-none transition-all";
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)] focus:shadow-[4px_4px_0px_var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black text-[var(--color-primary)] border border-[var(--color-primary)] focus:shadow-[0_0_10px_var(--color-primary)] font-vt323 tracking-widest placeholder:text-[var(--color-primary)]/50`;
            default: return `${base} bg-[var(--color-secondary)]/30 rounded-xl focus:ring-2 focus:ring-[var(--color-primary)]`;
        }
    }

    return (
        <div className="flex-grow flex flex-col h-full p-4 md:p-6 overflow-hidden">
            
            {/* Header Navigation */}
            <div className="flex items-center justify-between mb-6 flex-shrink-0">
                <h1 className="text-3xl md:text-4xl font-black text-[var(--color-foreground)] uppercase tracking-tighter font-vt323">
                    Stop Explorer
                </h1>
                {stage !== 'SEARCH' && (
                    <BrutalistButton onClick={handleBack} className="!px-4 !py-2 !text-sm">
                        &larr; Back
                    </BrutalistButton>
                )}
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar">
                
                {/* STAGE 1: SEARCH */}
                {stage === 'SEARCH' && (
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className={`w-full max-w-2xl ${getSearchContainerClasses()}`}>
                            <h2 className="text-2xl font-bold mb-6 text-center uppercase tracking-wide">Find a Bus Stop</h2>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    placeholder="Enter stop name (e.g., Arya Samaj)..." 
                                    value={searchQuery}
                                    onChange={handleSearch}
                                    onKeyDown={(e) => e.key === 'Enter' && executeSearch()}
                                    className={getInputClasses()}
                                    autoFocus
                                />
                                <button onClick={executeSearch} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-primary)] hover:scale-110 transition-transform">
                                    <SearchIcon />
                                </button>
                            </div>
                            <div className="mt-6 flex gap-2 flex-wrap justify-center">
                                {['Arya Samaj', 'Dadar', 'Bandra Station'].map(term => (
                                    <button 
                                        key={term} 
                                        onClick={() => { setSearchQuery(term); setTimeout(executeSearch, 100); }} // Hack for demo
                                        className="px-3 py-1 text-xs font-bold border border-[var(--color-foreground)]/30 rounded-full opacity-60 hover:opacity-100 transition-opacity"
                                    >
                                        {term}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* STAGE 2: CANDIDATES GRID */}
                {stage === 'CANDIDATES' && (
                    <div className="max-w-5xl mx-auto">
                        <p className="text-[var(--color-foreground)]/60 font-bold uppercase tracking-wider mb-4">Found {candidates.length} Poles for "{searchQuery}"</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {candidates.map((candidate) => (
                                <StopCandidateCard 
                                    key={candidate.id} 
                                    candidate={candidate} 
                                    onClick={() => handleSelectCandidate(candidate)} 
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* STAGE 3 & 4: STOP DETAILS & TIMELINE */}
                {stage === 'DETAILS' && selectedCandidate && (
                    <div className="max-w-5xl mx-auto flex flex-col gap-6 pb-8">
                        
                        {/* Stop Header Card */}
                        <div className={`p-6 ${design === DesignStyle.NEUBRUTALISM ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-4 border-[var(--color-foreground)] shadow-[6px_6px_0px_var(--color-foreground)]' : 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-2xl shadow-lg'}`}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-4xl font-black leading-none mb-2 font-vt323">{selectedCandidate.name}</h2>
                                    <div className="flex items-center gap-3 font-bold text-sm opacity-90">
                                        <span className="bg-black/20 px-2 py-1 rounded">ID: {selectedCandidate.id}</span>
                                        <span>{selectedCandidate.direction} Direction</span>
                                    </div>
                                </div>
                                
                                <button 
                                    onClick={toggleFavourite} 
                                    className={`p-3 rounded-full transition-all ${isFavourite ? 'bg-white text-red-500 shadow-md' : 'bg-black/20 text-white hover:bg-black/30'}`}
                                    title={isFavourite ? "Remove from Favourites" : "Add to Favourites"}
                                >
                                    <HeartIcon filled={isFavourite} />
                                </button>
                            </div>
                        </div>

                        {/* Routes Grid */}
                        <div>
                            <h3 className="text-xl font-bold text-[var(--color-foreground)] uppercase tracking-wider mb-4 flex items-center gap-2">
                                <BusFrontIcon /> Arriving Buses
                            </h3>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {stopRoutes.map((route) => (
                                    <div key={route.routeId} className="col-span-1 flex flex-col gap-2">
                                        <RouteArrivalCard 
                                            routeNo={route.routeNo} 
                                            dest={route.dest} 
                                            eta={route.eta} 
                                            onClick={() => setSelectedRouteId(selectedRouteId === route.routeId ? null : route.routeId)}
                                            isExpanded={selectedRouteId === route.routeId}
                                        />
                                        
                                        {/* Expanded Vertical Timeline (Stage 4) */}
                                        {selectedRouteId === route.routeId && (
                                            <div className="col-span-1 animate-fade-in-down bg-[var(--color-background)] border-2 border-[var(--color-foreground)]/10 rounded-xl overflow-hidden">
                                                <div className="p-3 bg-[var(--color-secondary)]/20 border-b border-[var(--color-foreground)]/10 font-bold text-xs uppercase tracking-widest">
                                                    Stop Sequence
                                                </div>
                                                <VerticalTimeline busId={route.routeNo} stops={route.stops} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};
