
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, BusSearchResult, BusDetails } from '../types';
import { SearchableSelect } from './SearchableSelect';
import { findBusRoutes, getBusDetails } from '../services/geminiService';
import { BrutalistButton } from './BrutalistButton';

// --- Icons ---
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const ArrowRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const StarIcon = ({ filled }: { filled: boolean }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
const InfoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;

export const TimetableView: React.FC = () => {
    const { design } = useDesign();
    const [selectedRoute, setSelectedRoute] = useState<BusSearchResult | null>(null);
    const [routeDetails, setRouteDetails] = useState<BusDetails | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isFavorite, setIsFavorite] = useState(false);

    const handleRouteSelect = async (route: BusSearchResult) => {
        setSelectedRoute(route);
        setIsLoading(true);
        setError(null);
        setRouteDetails(null);
        
        try {
            const { details } = await getBusDetails(route.route);
            setRouteDetails(details);
        } catch (err: any) {
            setError(err.message || "Failed to fetch timetable.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = () => {
        if (!selectedRoute || !routeDetails) return;
        const data = `Route: ${selectedRoute.route}\nFrom: ${selectedRoute.firstStop}\nTo: ${selectedRoute.lastStop}\nFrequency: ${routeDetails.frequency}\n\nTimetable:\n${routeDetails.timetable?.join('\n')}`;
        const blob = new Blob([data], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${selectedRoute.route}_Timetable.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const getContainerClasses = () => "w-full h-full flex flex-col overflow-hidden bg-[var(--color-background)]";

    const getCardClasses = () => {
        const base = "overflow-hidden transition-all duration-300 animate-fade-in-up flex flex-col";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-xl border border-[var(--color-foreground)]/10 shadow-sm`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-3xl shadow-md`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/30 backdrop-blur-xl border border-white/20 rounded-2xl`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/60 border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]`;
            case DesignStyle.NEUBRUTALISM:
            default: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]`;
        }
    };

    const getGridItemClasses = () => {
        const base = "py-3 px-1 text-center font-mono font-bold text-sm sm:text-base transition-all cursor-default";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)]/30 rounded-lg hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/30 rounded-xl hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/5 border border-white/10 rounded-lg hover:bg-white/20`;
            case DesignStyle.CYBERPUNK: return `${base} border border-[var(--color-primary)]/50 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)] hover:shadow-[0_0_8px_var(--color-primary)]`;
            case DesignStyle.NEUBRUTALISM:
            default: return `${base} border-2 border-[var(--color-foreground)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)] hover:shadow-[2px_2px_0px_var(--color-foreground)] active:translate-x-px active:translate-y-px active:shadow-none`;
        }
    }

    return (
        <div className={getContainerClasses()}>
            {/* --- Fixed Header Section --- */}
            <div className="flex-shrink-0 p-4 md:p-6 pb-0 z-20 bg-[var(--color-background)]/95 backdrop-blur-sm border-b border-[var(--color-foreground)]/5">
                <div className="max-w-5xl mx-auto w-full space-y-4">
                    <h1 className="text-3xl md:text-4xl font-black text-[var(--color-foreground)] tracking-tighter font-vt323 text-center mb-2">
                        FIND SCHEDULES
                    </h1>
                    
                    <div className="relative z-50 max-w-3xl mx-auto mb-4">
                        <SearchableSelect<BusSearchResult>
                            placeholder="Search by route number (e.g., A-115)..."
                            displayFn={(bus) => `${bus.route} (${bus.firstStop} - ${bus.lastStop})`}
                            onSearch={findBusRoutes}
                            onSelect={handleRouteSelect}
                            onClear={() => { setSelectedRoute(null); setRouteDetails(null); }}
                        />
                    </div>
                </div>
            </div>

            {/* --- Scrollable Body Section --- */}
            <div className="flex-grow overflow-y-auto custom-scrollbar p-4 md:p-6 pt-4">
                <div className="max-w-5xl mx-auto w-full pb-24 min-h-min">
                    
                    {/* --- Loading State --- */}
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center opacity-60 py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-[var(--color-primary)] mb-4"></div>
                            <p className="font-bold animate-pulse text-[var(--color-foreground)]">Fetching latest timetable...</p>
                        </div>
                    )}

                    {/* --- Error State --- */}
                    {error && (
                        <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-md text-red-600 font-bold text-center max-w-3xl mx-auto w-full">
                            {error}
                        </div>
                    )}

                    {/* --- Route Details Card --- */}
                    {!isLoading && selectedRoute && routeDetails && (
                        <div className={`${getCardClasses()} max-w-4xl mx-auto w-full`}>
                            
                            {/* Bento Header Layout */}
                            <div className="p-6 bg-[var(--color-secondary)]/10 border-b border-[var(--color-foreground)]/10">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                    
                                    {/* Main Identity Block */}
                                    <div className="md:col-span-2 p-6 bg-[var(--color-background)] rounded-2xl border border-[var(--color-foreground)]/10 flex items-center gap-6 shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-[var(--color-primary)]/10 rounded-full blur-2xl"></div>
                                        <div className={`w-20 h-20 flex-shrink-0 flex items-center justify-center text-3xl font-black rounded-2xl shadow-sm z-10 ${design === DesignStyle.CYBERPUNK ? 'bg-black border border-[var(--color-primary)] text-[var(--color-primary)]' : 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]'}`}>
                                            {selectedRoute.route}
                                        </div>
                                        <div className="z-10">
                                            <h2 className="text-3xl font-black text-[var(--color-foreground)] leading-none font-vt323 mb-2">ROUTE DETAILS</h2>
                                            <div className="flex items-center flex-wrap text-[var(--color-foreground)]/70 text-sm font-bold uppercase tracking-wide gap-2">
                                                <span>{selectedRoute.firstStop}</span>
                                                <ArrowRightIcon />
                                                <span>{selectedRoute.lastStop}</span>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => setIsFavorite(!isFavorite)} 
                                            className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${isFavorite ? 'text-yellow-400' : 'text-[var(--color-foreground)]/20 hover:text-yellow-400'}`}
                                        >
                                            <StarIcon filled={isFavorite} />
                                        </button>
                                    </div>

                                    {/* Side Stats Block */}
                                    <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
                                        <div className="p-4 bg-[var(--color-background)] rounded-2xl border border-[var(--color-foreground)]/10 flex flex-col justify-center items-center text-center shadow-sm">
                                            <ClockIcon />
                                            <span className="text-xs font-bold uppercase tracking-wider opacity-60 mt-1">Frequency</span>
                                            <span className="font-black text-lg leading-none mt-1">{routeDetails.frequency}</span>
                                        </div>
                                        <div className="p-4 bg-[var(--color-background)] rounded-2xl border border-[var(--color-foreground)]/10 flex flex-col justify-center items-center text-center shadow-sm">
                                            <div className="text-green-500 font-black text-lg">{routeDetails.stops.length}</div>
                                            <span className="text-xs font-bold uppercase tracking-wider opacity-60">Total Stops</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Alerts Full Width Block */}
                                {routeDetails.alerts && routeDetails.alerts.length > 0 && (
                                    <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-xl flex items-start gap-3 text-yellow-800">
                                        <div className="flex-shrink-0 mt-0.5"><AlertTriangleIcon /></div>
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-wider mb-1">Service Alert</h4>
                                            <p className="text-sm leading-tight">{routeDetails.alerts[0]}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Timetable Grid */}
                            <div className="p-6 bg-[var(--color-background)] flex-grow">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-sm font-bold text-[var(--color-foreground)]/60 uppercase tracking-wider pl-1">Upcoming Departures</h3>
                                    <BrutalistButton onClick={handleDownload} className="!px-3 !py-1 !text-xs !flex !items-center !gap-1">
                                        <DownloadIcon /> Offline PDF
                                    </BrutalistButton>
                                </div>
                                
                                {routeDetails.timetable && routeDetails.timetable.length > 0 ? (
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
                                        {routeDetails.timetable.map((time, idx) => (
                                            <div key={idx} className={getGridItemClasses()}>
                                                {time}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 bg-[var(--color-secondary)]/10 rounded-xl border-2 border-dashed border-[var(--color-foreground)]/20">
                                        <p className="text-[var(--color-foreground)]/60 italic mb-2">Detailed timetable not available for this date.</p>
                                        <p className="text-xs text-[var(--color-foreground)]/40">Check back later or try another route.</p>
                                    </div>
                                )}
                                
                                <div className="mt-8 text-center flex items-center justify-center gap-2 text-[var(--color-foreground)]/50 text-xs">
                                    <InfoIcon />
                                    <p>Times are scheduled departures from origin. Actual arrival may vary.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- Empty State --- */}
                    {!selectedRoute && !isLoading && (
                        <div className="flex flex-col items-center justify-center text-center p-8 opacity-50 max-w-lg mx-auto py-20">
                            <div className="w-24 h-24 bg-[var(--color-secondary)]/30 rounded-full flex items-center justify-center mb-6 text-[var(--color-foreground)] border-4 border-[var(--color-foreground)]/10">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">No Route Selected</h3>
                            <p className="text-[var(--color-foreground)]/70">Search for a bus route number above to view its full schedule, stops, and live alerts.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
