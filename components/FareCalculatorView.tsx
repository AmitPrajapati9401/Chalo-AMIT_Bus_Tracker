
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';

// --- Icons ---
const AutoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>;
const TaxiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2h4"/><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.64 5h-7.28a2 2 0 0 0-1.86 1.3L5 10 3 8"/><path d="M16 5h-8"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/><path d="M2 12h20"/><path d="M4 12v5"/><path d="M20 12v5"/></svg>;
const NightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>;

export const FareCalculatorView: React.FC = () => {
    const { design } = useDesign();
    const [mode, setMode] = useState<'auto' | 'taxi'>('auto');
    const [distance, setDistance] = useState(1.5);
    const [isNight, setIsNight] = useState(false);

    // Mumbai Fare Rates (Approximate 2024/2025)
    // Auto: Base 23 for 1.5km, approx 15.33/km after
    // Taxi: Base 28 for 1.5km, approx 18.66/km after
    const calculateFare = () => {
        const baseFare = mode === 'auto' ? 23 : 28;
        const perKm = mode === 'auto' ? 15.33 : 18.66;
        
        let total = 0;
        if (distance <= 1.5) {
            total = baseFare;
        } else {
            total = baseFare + (distance - 1.5) * perKm;
        }

        if (isNight) {
            total *= 1.25; // 25% surcharge
        }

        return Math.round(total);
    };

    const fare = calculateFare();

    const getThemeColors = () => {
        if (mode === 'auto') return 'bg-yellow-400 text-black border-black'; // Auto livery
        return 'bg-black text-yellow-400 border-yellow-400'; // Taxi livery (Kaali Peeli)
    };

    return (
        <div className="flex-grow overflow-y-auto p-4 md:p-6 bg-[var(--color-background)]">
            <div className="max-w-md mx-auto w-full">
                
                <h1 className="text-3xl font-black text-center mb-8 font-vt323 uppercase text-[var(--color-foreground)]">Meter Down</h1>

                {/* Digital Meter Display */}
                <div className={`p-8 rounded-3xl border-4 shadow-xl mb-8 transition-colors duration-300 ${getThemeColors()} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <span className="text-xs font-black uppercase tracking-[0.2em] mb-2 opacity-80">Estimated Fare</span>
                        <div className="flex items-start">
                            <span className="text-2xl font-bold mt-2">₹</span>
                            <span className="text-8xl font-black font-vt323 leading-none">{fare}</span>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm font-bold bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                            {mode === 'auto' ? 'AUTO RICKSHAW' : 'KAALI PEELI TAXI'}
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className={`space-y-6 ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black p-6 shadow-[4px_4px_0px_black]' : 'bg-[var(--color-secondary)]/20 p-6 rounded-2xl'}`}>
                    
                    {/* Vehicle Toggle */}
                    <div className="flex bg-[var(--color-background)] p-1 rounded-xl border border-[var(--color-foreground)]/10">
                        <button 
                            onClick={() => setMode('auto')}
                            className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${mode === 'auto' ? 'bg-yellow-400 text-black shadow-md' : 'text-[var(--color-foreground)] opacity-50'}`}
                        >
                            <AutoIcon /> Auto
                        </button>
                        <button 
                            onClick={() => setMode('taxi')}
                            className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 font-bold transition-all ${mode === 'taxi' ? 'bg-black text-yellow-400 shadow-md' : 'text-[var(--color-foreground)] opacity-50'}`}
                        >
                            <TaxiIcon /> Taxi
                        </button>
                    </div>

                    {/* Time Toggle */}
                    <div className="flex justify-between items-center px-2">
                        <span className="font-bold text-[var(--color-foreground)]">Time of Travel</span>
                        <div className="flex bg-[var(--color-background)] rounded-full border border-[var(--color-foreground)]/20 p-1">
                            <button onClick={() => setIsNight(false)} className={`p-2 rounded-full transition-all ${!isNight ? 'bg-orange-100 text-orange-600' : 'text-[var(--color-foreground)]/40'}`}><SunIcon /></button>
                            <button onClick={() => setIsNight(true)} className={`p-2 rounded-full transition-all ${isNight ? 'bg-blue-900 text-white' : 'text-[var(--color-foreground)]/40'}`}><NightIcon /></button>
                        </div>
                    </div>

                    {/* Distance Slider */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="font-bold text-[var(--color-foreground)]">Distance</label>
                            <span className="font-mono font-bold text-[var(--color-primary)]">{distance.toFixed(1)} km</span>
                        </div>
                        <input 
                            type="range" 
                            min="1.5" 
                            max="50" 
                            step="0.1" 
                            value={distance} 
                            onChange={(e) => setDistance(parseFloat(e.target.value))}
                            className="w-full h-3 bg-[var(--color-secondary)] rounded-lg appearance-none cursor-pointer accent-[var(--color-primary)]"
                        />
                        <div className="flex justify-between text-xs font-bold opacity-40 mt-1">
                            <span>1.5 km</span>
                            <span>50 km</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
