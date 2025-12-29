
import React, { useState, useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { SearchableSelect } from './SearchableSelect';
import { DatePicker } from './DatePicker';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, JourneyPlan, View, BusSearchResult, Source } from '../types';
import { planJourney, findLocations, findBusRoutes } from '../services/geminiService';

// --- Icons ---
const Icons = {
    HollowCircle: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="8"/></svg>,
    MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>,
    Interchange: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 4v16m0-16l-3 3m3-3l3 3" />
            <path d="M7 20V4m0 16l-3-3m3 3l3-3" />
        </svg>
    ),
    Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    ArrowRight: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
    Leaf: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 8a7 7 0 0 1-9 10Z"/><path d="M11 20v-5"/><path d="M11 15c-1-2.5-3.5-4-3.5-4"/></svg>,
};

const PlanCard: React.FC<{ plan: JourneyPlan; onClick: () => void }> = ({ plan, onClick }) => {
    const { design } = useDesign();
    
    const getCardStyle = () => {
        const base = "w-full p-5 mb-4 relative overflow-hidden transition-all duration-300 animate-card-entry cursor-pointer";
        switch (design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-white border-4 border-black shadow-[6px_6px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_black]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.1)] hover:shadow-[0_0_15px_var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl hover:bg-white/20`;
            default: return `${base} bg-[var(--color-background)] rounded-[2rem] border border-[var(--color-foreground)]/10 shadow-sm hover:shadow-lg`;
        }
    };

    return (
        <div className={getCardStyle()} onClick={onClick}>
            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-2">
                    {plan.carbonSaving && plan.carbonSaving > 0.5 && <span className="bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-widest"><Icons.Leaf /> Eco Choice</span>}
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black opacity-40 uppercase tracking-widest block">Fare</span>
                    <span className="text-lg font-black text-[var(--color-primary)]">{plan.fareEstimate}</span>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center flex-shrink-0
                    ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)] text-black' : 'bg-[var(--color-foreground)] text-[var(--color-background)]'}
                `}>
                    <span className="text-2xl font-black font-vt323 leading-none">{plan.routeName.split(' ')[0]}</span>
                </div>

                <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                        <span className="text-2xl font-black text-[var(--color-foreground)] tracking-tighter leading-none">{plan.travelTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-bold opacity-40 uppercase tracking-widest">
                        <span className="truncate max-w-[80px]">{plan.firstStop || 'Origin'}</span>
                        <Icons.ArrowRight />
                        <span className="truncate max-w-[80px]">{plan.lastStop || 'Dest'}</span>
                    </div>
                </div>
                <div className="opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    <Icons.ArrowRight />
                </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-black/5">
                <ul className="space-y-1">
                    {plan.steps.slice(0, 2).map((s, i) => (
                        <li key={i} className="text-[10px] font-bold text-[var(--color-foreground)]/60 line-clamp-1">• {s}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export const AdvancedJourneyPlanner: React.FC<any> = ({ 
    onViewDetails,
    initialFrom,
    initialTo,
    onPlanInitiated,
    addRecentSearch,
    setActiveView,
    addBusToSimulation
}) => {
    const { design } = useDesign();
    const [from, setFrom] = useState(initialFrom || '');
    const [to, setTo] = useState(initialTo || '');
    const [activeTab, setActiveTab] = useState<'plan' | 'routes' | 'suggest'>('plan');
    const [stage, setStage] = useState<'INPUT' | 'RESULTS'>(initialFrom && initialTo ? 'RESULTS' : 'INPUT');
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const [date, setDate] = useState('Today');
    const [isLoading, setIsLoading] = useState(false);
    const [plans, setPlans] = useState<JourneyPlan[]>([]);
    const [sources, setSources] = useState<Source[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (initialFrom && initialTo) handlePathfind();
    }, []);

    const handlePathfind = async () => {
        if (!from || !to) return;
        setIsLoading(true);
        setError(null);
        addRecentSearch?.(from, to);
        try {
            const result = await planJourney(from, to);
            setPlans(result.plans);
            setSources(result.sources);
            setStage('RESULTS');
            onPlanInitiated?.();
        } catch (e: any) {
            setError(e.message || "Failed to trajectory map.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleTrack = (plan: JourneyPlan) => {
        if (plan.routeId) {
            addBusToSimulation?.({
                id: plan.routeId,
                route: plan.routeName.split(' ')[0],
                firstStop: plan.firstStop || "Origin",
                lastStop: plan.lastStop || "Destination"
            });
            setActiveView(View.TRACK);
        }
    };

    const getCardClasses = () => {
        const base = "w-full max-w-md p-6 relative z-10 transition-all duration-300";
        switch (design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-white border-2 border-black shadow-[8px_8px_0px_black]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.1)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[2rem] shadow-xl`;
            default: return `${base} bg-[var(--color-background)] rounded-3xl border border-gray-100 shadow-lg`;
        }
    }

    const tabClass = (id: string) => `
        flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-all
        ${activeTab === id ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-transparent text-[var(--color-foreground)] opacity-50'}
    `;

    return (
        <div className="flex-grow flex flex-col h-full bg-[var(--color-background)] overflow-hidden">
            
            {/* Header Tabs */}
            <div className="p-4 bg-[var(--color-background)] z-20 flex-shrink-0">
                <div className="max-w-md mx-auto flex border-2 border-[var(--color-foreground)]/10 rounded-full overflow-hidden">
                    <button onClick={() => { setActiveTab('plan'); setStage('INPUT'); }} className={tabClass('plan')}>Plan</button>
                    <button onClick={() => setActiveTab('routes')} className={tabClass('routes')}>Routes</button>
                    <button onClick={() => setActiveTab('suggest')} className={tabClass('suggest')}>AI Suggest</button>
                </div>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar px-6 pb-32">
                <div className="max-w-md mx-auto space-y-8 py-4">
                    
                    {activeTab === 'plan' && stage === 'INPUT' && (
                        <>
                            <h2 className="text-3xl font-black tracking-tight text-[var(--color-foreground)] leading-none font-vt323 uppercase">
                                Journey Planner
                            </h2>

                            <div className={getCardClasses()}>
                                <div className="relative space-y-6">
                                    {/* Trajectory Line removed as per user request */}
                                    <div className="absolute right-[-8px] top-[3.75rem] z-20">
                                        <button onClick={() => { const t = from; setFrom(to); setTo(t); }} className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-background)] border-2 border-black shadow-md active:scale-90 transition-transform">
                                            <Icons.Interchange />
                                        </button>
                                    </div>
                                    <div className="relative z-10 flex items-start gap-4">
                                        <div className="text-[var(--color-primary)] mt-6"><Icons.HollowCircle /></div>
                                        <div className="flex-grow">
                                            <label className="text-[9px] font-black uppercase opacity-40">From</label>
                                            <SearchableSelect variant="booking" displayFn={l => l.name} placeholder="Starting Point" onSearch={findLocations} onSelect={l => setFrom(l.name)} initialValue={from} />
                                        </div>
                                    </div>
                                    <div className="relative z-10 flex items-start gap-4">
                                        <div className="text-[var(--color-primary)] mt-6"><Icons.MapPin /></div>
                                        <div className="flex-grow">
                                            <label className="text-[9px] font-black uppercase opacity-40">To</label>
                                            <SearchableSelect variant="booking" displayFn={l => l.name} placeholder="Destination" onSearch={findLocations} onSelect={l => setTo(l.name)} initialValue={to} />
                                        </div>
                                    </div>
                                    <hr className="opacity-10" />
                                    <div className="relative z-10 flex items-start gap-4 cursor-pointer" onClick={() => setIsDatePickerOpen(true)}>
                                        <div className="text-[var(--color-primary)] mt-6"><Icons.Calendar /></div>
                                        <div className="flex-grow">
                                            <label className="text-[9px] font-black uppercase opacity-40">Departure</label>
                                            <p className="text-xl font-black text-[var(--color-foreground)] py-1">{date}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <BrutalistButton onClick={handlePathfind} disabled={isLoading} className="w-full !py-4 !text-lg !rounded-full shadow-xl">
                                {isLoading ? 'Calculating...' : 'FIND BUS'}
                            </BrutalistButton>
                        </>
                    )}

                    {activeTab === 'plan' && stage === 'RESULTS' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <h2 className="text-2xl font-black uppercase font-vt323 leading-none">Itineraries</h2>
                                    <p className="text-[10px] font-bold opacity-50 mt-1 uppercase tracking-widest">{from} → {to}</p>
                                </div>
                                <BrutalistButton onClick={() => setStage('INPUT')} className="!px-3 !py-1 !text-[10px] !rounded-full">Refine</BrutalistButton>
                            </div>

                            {plans.length > 0 ? (
                                <div className="space-y-2">
                                    {plans.map((plan, idx) => (
                                        <PlanCard key={idx} plan={plan} onClick={() => handleTrack(plan)} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12 opacity-50 italic">No routes found.</div>
                            )}

                            {sources.length > 0 && (
                                <div className="mt-8 p-4 bg-black/5 rounded-xl border border-black/10">
                                    <p className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-2">Grounding Sources</p>
                                    <div className="space-y-1">
                                        {sources.map((s, i) => (
                                            <a key={i} href={s.web.uri} target="_blank" rel="noreferrer" className="block text-[10px] font-bold text-blue-600 underline truncate">{s.web.title}</a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'routes' && (
                         <div className="space-y-6">
                            <h2 className="text-2xl font-black uppercase font-vt323">Route Explorer</h2>
                            <SearchableSelect<BusSearchResult>
                                placeholder="Enter Bus Route (e.g., A-115)"
                                displayFn={b => `${b.route} (${b.firstStop} - ${b.lastStop})`}
                                onSearch={findBusRoutes}
                                onSelect={b => { setActiveView(View.TIMETABLE); }}
                            />
                            <div className="p-8 text-center border-4 border-dashed border-black/10 rounded-3xl opacity-40 font-black">
                                SEARCH ABOVE TO VIEW FULL TIMETABLE
                            </div>
                         </div>
                    )}

                    {activeTab === 'suggest' && (
                        <div className="space-y-6">
                            <h2 className="text-2xl font-black uppercase font-vt323">AI Suggestions</h2>
                            <div className={`p-6 ${getCardClasses()} !bg-purple-600/10 !border-purple-500`}>
                                <div className="text-3xl mb-4">✨</div>
                                <p className="font-bold text-sm leading-relaxed mb-6">
                                    "I can recommend specific modes based on your needs. Would you like the fastest path, or the most comfortable AC ride?"
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    <BrutalistButton className="!text-[10px] !py-2">Fastest</BrutalistButton>
                                    <BrutalistButton className="!text-[10px] !py-2 !bg-purple-600 !text-white">Comfort (AC)</BrutalistButton>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <DatePicker 
                isOpen={isDatePickerOpen} 
                onClose={() => setIsDatePickerOpen(false)} 
                onConfirm={(d) => { setDate(d.toLocaleDateString()); setIsDatePickerOpen(false); }} 
            />
        </div>
    );
};
