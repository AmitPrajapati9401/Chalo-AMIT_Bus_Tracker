
import React, { useState, useEffect } from 'react';
import { Bus, FavoriteStop, DesignStyle } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { FavouriteBusCard } from './FavouriteBusCard';
import { BrutalistButton } from './BrutalistButton';

interface FavouritesViewProps {
    favouriteBuses: Bus[];
    favouriteStops: FavoriteStop[];
    onRemoveBus: (bus: Bus) => void;
    onRemoveStop: (stopId: string) => void;
    onTrackBus: (bus: Bus) => void;
}

// Icons
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>;
const StopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 20h-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2Z"/><path d="M9 4V2"/><path d="M15 4V2"/><path d="m9 20-3-3"/><path d="m15 20 3-3"/><path d="M12 12V6"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;

export const FavouritesView: React.FC<FavouritesViewProps> = ({ favouriteBuses, favouriteStops, onRemoveBus, onRemoveStop, onTrackBus }) => {
    const { design } = useDesign();

    const getContainerClasses = () => {
        const base = "p-4 md:p-6 max-w-5xl mx-auto w-full flex flex-col gap-6 overflow-y-auto h-full";
        return base;
    };

    const getSectionHeader = (title: string, icon: React.ReactNode, count: number) => (
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-sm">
                    {icon}
                </div>
                <h2 className="text-2xl font-black text-[var(--color-foreground)] font-vt323 uppercase tracking-wide">{title}</h2>
            </div>
            <span className="text-sm font-bold px-3 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-foreground)] opacity-80">
                {count}
            </span>
        </div>
    );

    const getStopCardClasses = () => {
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return "p-4 bg-[var(--color-background)] border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)]";
            case DesignStyle.CYBERPUNK: return "p-4 bg-black/60 border border-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]";
            case DesignStyle.GLASSMORPHISM: return "p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl";
            case DesignStyle.MATERIAL3: return "p-4 bg-[var(--color-secondary)]/20 rounded-2xl";
            default: return "p-4 bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-xl shadow-sm";
        }
    };

    return (
        <div className={getContainerClasses()}>
            <div className="text-center mb-2">
                <h1 className="text-4xl md:text-5xl font-black text-[var(--color-foreground)] font-vt323 uppercase tracking-tighter">Your Shortcuts</h1>
                <p className="text-[var(--color-foreground)]/60">Quick access to your most used routes and stops.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Section: Favourite Buses */}
                <section className="flex flex-col">
                    {getSectionHeader("Saved Buses", <BusIcon />, favouriteBuses.length)}
                    
                    {favouriteBuses.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            {favouriteBuses.map(bus => (
                                <div key={bus.id} className="relative group">
                                    <FavouriteBusCard 
                                        bus={bus} 
                                        onClick={() => onTrackBus(bus)} 
                                    />
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); onRemoveBus(bus); }}
                                        className="absolute top-2 right-2 p-2 rounded-full bg-red-500/10 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                                        title="Remove from favourites"
                                    >
                                        <TrashIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-grow flex flex-col items-center justify-center p-8 border-2 border-dashed border-[var(--color-foreground)]/20 rounded-2xl text-center">
                            <p className="text-[var(--color-foreground)]/50 font-bold mb-2">No buses saved yet.</p>
                            <p className="text-xs text-[var(--color-foreground)]/40">Track a bus and tap 'Add to Favourites'</p>
                        </div>
                    )}
                </section>

                {/* Section: Favourite Stops */}
                <section className="flex flex-col">
                    {getSectionHeader("Saved Stops", <StopIcon />, favouriteStops.length)}

                    {favouriteStops.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {favouriteStops.map(stop => (
                                <div key={stop.id} className={`${getStopCardClasses()} flex flex-col justify-between group relative`}>
                                    <div>
                                        <h3 className="font-black text-lg text-[var(--color-foreground)] leading-tight mb-1">{stop.name}</h3>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)]/50">ID: {stop.id}</p>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-[var(--color-foreground)]/10 flex justify-between items-center">
                                        <span className="text-xs font-bold text-[var(--color-primary)]">View Routes &rarr;</span>
                                    </div>
                                    <button 
                                        onClick={() => onRemoveStop(stop.id)}
                                        className="absolute top-2 right-2 p-1.5 rounded-md text-[var(--color-foreground)]/30 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                                    >
                                        <TrashIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-grow flex flex-col items-center justify-center p-8 border-2 border-dashed border-[var(--color-foreground)]/20 rounded-2xl text-center">
                            <p className="text-[var(--color-foreground)]/50 font-bold mb-2">No stops saved yet.</p>
                            <p className="text-xs text-[var(--color-foreground)]/40">Star a stop while exploring to see it here.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};