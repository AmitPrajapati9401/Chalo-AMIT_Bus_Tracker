import React from 'react';
import { SavedJourney, DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';

interface CarbonFootprintViewProps {
    journeys: SavedJourney[];
    onBack: () => void;
    steps?: number;
}

const LeafIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.97 3.66 9.13 8.42 9.88V12H5c0-3.87 3.13-7 7-7s7 3.13 7 7h-5.42v9.88C18.34 21.13 22 16.97 22 12z"></path></svg>;
const FootIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"/><path d="M14 2v6h6"/><path d="M10 22v-6.5"/><path d="M10 10.5c0-3-2-4-2-4s-2 1-2 4 2 4 2 4z"/></svg>;

export const CarbonFootprintView: React.FC<CarbonFootprintViewProps> = ({ journeys, onBack, steps = 0 }) => {
    const { design } = useDesign();

    const totalCarbonSaved = journeys.reduce((acc, journey) => {
        const journeySaving = journey.plans.reduce((planAcc, plan) => planAcc + (plan.carbonSaving || 0), 0);
        return acc + journeySaving;
    }, 0);

    const treesSavedEquivalent = totalCarbonSaved / 21; 
    const nextGoal = 50; 
    const progressToGoal = (totalCarbonSaved / nextGoal) * 100;
    const caloriesBurned = Math.floor(steps * 0.04);

    const getMainContainerClasses = () => {
        const base = "w-full max-w-4xl mx-auto my-4 p-6 transition-all duration-300";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-xl shadow-sm border border-[var(--color-foreground)]/10`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-[2rem] shadow-lg`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/60 border border-[var(--color-primary)] scanline-container shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.2)]`;
            default: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]`;
        }
    };

    const getStatCardClasses = (type: 'green' | 'orange') => {
        const base = "p-6 flex flex-col items-center justify-center text-center transition-all duration-300 relative overflow-hidden";
        const isGreen = type === 'green';
        const colorClass = isGreen ? 'text-green-600' : 'text-orange-600';
        const bgClass = isGreen ? 'bg-green-500/10' : 'bg-orange-500/10';
        const borderClass = isGreen ? 'border-green-600' : 'border-orange-600';

        switch (design) {
            case DesignStyle.FLAT: return `${base} ${bgClass} rounded-lg`;
            case DesignStyle.MATERIAL3: return `${base} ${bgClass} rounded-3xl`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/5 backdrop-blur-md border border-white/10 rounded-xl text-white`;
            case DesignStyle.GHIBLI: return `${base} bg-white/80 border border-[var(--color-secondary)] rounded-xl shadow-sm`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/40 border ${borderClass} shadow-[0_0_10px_${isGreen ? '#16a34a' : '#ea580c'}]`;
            default: return `${base} ${bgClass} border-2 ${borderClass} shadow-[4px_4px_0px_currentColor] ${colorClass}`;
        }
    };

    const getProgressContainerClasses = () => {
        switch (design) {
            case DesignStyle.FLAT: return "h-4 bg-gray-200 rounded-full overflow-hidden";
            case DesignStyle.MATERIAL3: return "h-4 bg-[var(--color-secondary)]/30 rounded-full overflow-hidden";
            case DesignStyle.GLASSMORPHISM: return "h-4 bg-white/10 rounded-full border border-white/20 overflow-hidden";
            case DesignStyle.CYBERPUNK: return "h-6 bg-black border border-[var(--color-primary)]";
            default: return "h-6 bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)]";
        }
    };

    const getListItemClasses = () => {
        const base = "p-4 flex justify-between items-center transition-all duration-200";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)]/30 rounded-lg mb-2`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/20 rounded-2xl mb-2`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/5 border-b border-white/10 mb-0 first:rounded-t-xl last:rounded-b-xl`;
            case DesignStyle.GHIBLI: return `${base} bg-white/50 border-b border-[var(--color-secondary)] mb-0 first:rounded-t-xl last:rounded-b-xl`;
            case DesignStyle.CYBERPUNK: return `${base} border-b border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/10 text-[var(--color-primary)]`;
            default: return `${base} border-b-2 border-[var(--color-foreground)] last:border-b-0 hover:bg-[var(--color-secondary)]`;
        }
    };

    return (
        <div className="p-4 flex-grow flex flex-col items-center overflow-y-auto">
            <div className={getMainContainerClasses()}>
                <div className="flex justify-between items-center mb-8">
                    <BrutalistButton onClick={onBack} className="!p-2 !px-4 !text-sm">&larr; Back</BrutalistButton>
                    <h1 className="text-3xl md:text-4xl font-black font-vt323 text-[var(--color-primary)] text-right leading-none">
                        YOUR<br/>GREEN IMPACT
                    </h1>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* CO2 Stat Card */}
                    <div className={getStatCardClasses('green')}>
                        <div className={`mb-2 p-3 rounded-full ${design === DesignStyle.CYBERPUNK ? 'bg-green-900 text-green-400' : 'bg-green-100 text-green-700'}`}><LeafIcon /></div>
                        <p className="font-bold opacity-80 uppercase tracking-widest text-xs mb-1">Total CO₂ Saved</p>
                        <p className="text-5xl font-black font-vt323 leading-none">{totalCarbonSaved.toFixed(1)} <span className="text-2xl">kg</span></p>
                        <div className={`mt-4 text-xs font-bold px-3 py-1 rounded-full inline-block border border-current ${design === DesignStyle.GLASSMORPHISM ? 'bg-white/10' : 'bg-white/50'}`}>
                            ~ {treesSavedEquivalent.toFixed(1)} Trees Planted 🌳
                        </div>
                    </div>
                    
                    {/* Steps Stat Card */}
                    <div className={getStatCardClasses('orange')}>
                        <div className={`mb-2 p-3 rounded-full ${design === DesignStyle.CYBERPUNK ? 'bg-orange-900 text-orange-400' : 'bg-orange-100 text-orange-700'}`}><FootIcon /></div>
                        <p className="font-bold opacity-80 uppercase tracking-widest text-xs mb-1">Steps Today</p>
                        <p className="text-5xl font-black font-vt323 leading-none">{steps}</p>
                        <div className={`mt-4 text-xs font-bold px-3 py-1 rounded-full inline-block border border-current ${design === DesignStyle.GLASSMORPHISM ? 'bg-white/10' : 'bg-white/50'}`}>
                            ~ {caloriesBurned} kcal Burned 🔥
                        </div>
                    </div>
                </div>

                <div className="mb-10">
                    <div className="flex justify-between items-end mb-2">
                        <h3 className="font-bold text-lg">Next Goal: <span className="text-[var(--color-primary)]">{nextGoal} kg</span></h3>
                        <span className="font-mono text-sm opacity-70">{progressToGoal.toFixed(0)}%</span>
                    </div>
                    <div className={getProgressContainerClasses()}>
                        <div 
                            className={`h-full transition-all duration-1000 ease-out relative overflow-hidden ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]' : 'bg-green-500'}`} 
                            style={{ width: `${Math.min(progressToGoal, 100)}%` }} 
                        >
                            {design === DesignStyle.NEUBRUTALISM && (
                                <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2nk5+d/D8R79uz5/xrFvXv3/kO4IP6///9/GwAA+s0b7W129QAAAABJRU5ErkJggg==')] opacity-20"></div>
                            )}
                        </div>
                    </div>
                    <p className="text-xs text-right mt-1 opacity-60">Keep taking public transport to reach your goal!</p>
                </div>

                <div>
                    <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-[var(--color-foreground)]">
                        <span className="text-2xl">🚌</span> Recent Eco-Journeys
                    </h3>
                    <div className={`max-h-64 overflow-y-auto pr-2 custom-scrollbar ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)]' : ''}`}>
                        {journeys.length > 0 ? journeys.slice(0, 10).map(journey => (
                             <div key={journey.id} className={getListItemClasses()}>
                                <div>
                                    <div className="flex items-baseline gap-2 text-[var(--color-foreground)]">
                                        <span className="font-bold text-lg">{journey.from}</span>
                                        <span className="opacity-50">→</span>
                                        <span className="font-bold text-lg">{journey.to}</span>
                                    </div>
                                    <p className="text-xs opacity-60 font-mono mt-1 text-[var(--color-foreground)]">{new Date(journey.savedAt).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-xl text-green-600 leading-none">
                                        -{ (journey.plans[0]?.carbonSaving || 0).toFixed(1) }
                                    </p>
                                    <p className="text-[10px] uppercase font-bold opacity-60 text-[var(--color-foreground)]">kg CO₂</p>
                                </div>
                             </div>
                        )) : (
                            <div className="p-8 text-center opacity-60 italic text-[var(--color-foreground)]">
                                No journeys recorded yet. Start traveling to save the planet!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};