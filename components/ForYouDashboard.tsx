
import React from 'react';
import { DesignStyle, DashboardData, Bus, Pass, UserProfile } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { FavouriteBusCard } from './FavouriteBusCard';
import { HolographicCard } from './HolographicCard';

// --- Icons ---
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C7.31 0 3.5 3.81 3.5 8.5c0 5.4 7.78 14.97 8.12 15.38.19.22.57.22.76 0 .34-.41 8.12-9.98 8.12-15.38C20.5 3.81 16.69 0 12 0zm0 11.5c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>;
const StarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
const ArrowRight = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"></path><circle cx="7" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle></svg>;
const CloudSunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const ChatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;

interface ForYouDashboardProps {
  data: DashboardData;
  onPlanTrip?: (toLocation: string) => void;
  onRateTrip?: () => void;
  onTrackBus?: (bus: Bus) => void;
  wallet: { balance: number; activePass: Pass | null };
  onNavigateToRewards?: () => void;
  // Added missing onNavigateToProfile to interface
  onNavigateToProfile?: () => void;
  onViewStops?: () => void;
  onChatClick?: () => void;
  onSOSClick?: () => void;
  onNapGuardClick?: () => void;
  userProfile?: UserProfile;
}

const BentoCard: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void; delay?: string }> = ({ children, className = '', onClick, delay }) => {
    const { design } = useDesign();
    const base = "relative p-5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group animate-card-entry";
    
    const themeStyles = {
        [DesignStyle.NEUBRUTALISM]: "bg-white border-2 border-black shadow-[4px_4px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_black]",
        [DesignStyle.CYBERPUNK]: "bg-black/60 border border-[var(--color-primary)] shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.2)] hover:shadow-[0_0_20px_var(--color-primary)]",
        [DesignStyle.GLASSMORPHISM]: "bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] hover:bg-white/20",
        [DesignStyle.MATERIAL3]: "bg-[var(--color-secondary)]/20 rounded-[2.5rem] hover:bg-[var(--color-secondary)]/30 border border-transparent",
        [DesignStyle.FLAT]: "bg-[var(--color-background)] border border-[var(--color-foreground)]/10 rounded-2xl shadow-sm hover:shadow-md",
        [DesignStyle.GHIBLI]: "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-sm",
    };

    return (
        <div 
            onClick={onClick} 
            className={`${base} ${themeStyles[design] || themeStyles[DesignStyle.NEUBRUTALISM]} ${className}`}
            style={{ animationDelay: delay }}
        >
            {children}
        </div>
    );
};

export const ForYouDashboard: React.FC<ForYouDashboardProps> = ({ 
    data, 
    onViewStops, 
    onChatClick, 
    onNavigateToRewards, 
    // Destructured missing onNavigateToProfile
    onNavigateToProfile,
    onTrackBus, 
    onSOSClick, 
    onNapGuardClick, 
    onRateTrip,
    wallet, 
    userProfile 
}) => {
    return (
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[minmax(140px,auto)] pb-24">
            
            {/* 1. Wallet Card (Bento Large 2x2) */}
            <div className="col-span-2 row-span-2">
                <HolographicCard pass={wallet.activePass} balance={wallet.balance} className="h-full" />
            </div>

            {/* 2. Smart Alert (Bento Wide 2x1) */}
            <BentoCard 
                className={`col-span-2 ${data.smartAlert?.type === 'warning' ? '!bg-red-500/10 !border-red-500' : '!bg-blue-500/10 !border-blue-500'}`}
                onClick={onViewStops}
            >
                <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 rounded-lg ${data.smartAlert?.type === 'warning' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}`}>
                        <BellIcon />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Status Update</span>
                </div>
                <div>
                    <h3 className="font-black text-lg leading-tight uppercase font-vt323">{data.smartAlert?.title || "System Normal"}</h3>
                    <p className="text-xs font-medium opacity-80 mt-1 line-clamp-2">{data.smartAlert?.message || "All bus lines are currently operating on their regular schedules."}</p>
                </div>
            </BentoCard>

            {/* 3. Rewards Stat (Square 1x1) */}
            <BentoCard onClick={onNavigateToRewards} delay="100ms">
                <div className="p-2 bg-yellow-400 text-black rounded-lg w-fit"><TrophyIcon /></div>
                <div>
                    <p className="text-2xl font-black leading-none">{userProfile?.points || 0}</p>
                    <p className="text-[10px] font-bold uppercase opacity-60 mt-1">Chalo Points</p>
                </div>
            </BentoCard>

            {/* 4. Weather (Square 1x1) */}
            <BentoCard className="cursor-default" delay="150ms">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg w-fit"><CloudSunIcon /></div>
                <div>
                    <p className="text-2xl font-black leading-none">28°C</p>
                    <p className="text-[10px] font-bold uppercase opacity-60 mt-1">Mumbai Sky</p>
                </div>
            </BentoCard>

            {/* 5. SOS Card (Wide 2x1) */}
            <BentoCard className="col-span-2 !bg-red-600 !text-white !border-red-700" onClick={onSOSClick} delay="200ms">
                <div className="flex justify-between items-start">
                    <div className="p-2 bg-white text-red-600 rounded-lg animate-pulse"><ShieldIcon /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Immediate Assistance</span>
                </div>
                <div className="flex justify-between items-end">
                    <h3 className="text-3xl font-black uppercase font-vt323">SOS Mode</h3>
                    <ArrowRight />
                </div>
            </BentoCard>

            {/* 6. Nap Guard (Vertical 1x2 or 1x1) */}
            <BentoCard className="bg-indigo-900 text-white" onClick={onNapGuardClick} delay="250ms">
                <div className="p-2 bg-white/20 rounded-lg w-fit"><MoonIcon /></div>
                <div>
                    <p className="text-lg font-black leading-tight uppercase font-vt323">Nap Guard</p>
                    <p className="text-[9px] font-bold opacity-60">Wake me at my stop</p>
                </div>
            </BentoCard>

            {/* 7. Community Chat (Square 1x1) */}
            <BentoCard onClick={onChatClick} delay="300ms">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg w-fit"><ChatIcon /></div>
                <div>
                    <p className="text-lg font-black leading-tight uppercase font-vt323">Transit Chat</p>
                    <p className="text-[9px] font-bold opacity-60">Join 150+ locals</p>
                </div>
            </BentoCard>

            {/* 8. Favourites Row (Wide 2x1) */}
            {data.favouriteBuses && data.favouriteBuses.length > 0 && (
                <div className="col-span-2 row-span-2 space-y-3">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 px-2">Pinned Routes</h4>
                    {data.favouriteBuses.slice(0, 2).map(bus => (
                        <FavouriteBusCard key={bus.id} bus={bus} onClick={() => onTrackBus && onTrackBus(bus)} />
                    ))}
                    <button className="w-full py-2 text-[10px] font-black uppercase border-2 border-dashed border-[var(--color-foreground)]/20 opacity-40 rounded-xl hover:opacity-100 transition-opacity">
                        + Add Route
                    </button>
                </div>
            )}

            {/* 9. Rate Trip Banner (Bento 2x1) */}
            <BentoCard 
                className="col-span-2 !bg-yellow-400 !text-black !border-black"
                onClick={onRateTrip}
                delay="400ms"
            >
                <div className="flex items-center gap-3">
                    <div className="text-2xl"><StarIcon /></div>
                    <div>
                        <h3 className="text-xl font-black uppercase leading-none font-vt323">Rate Your Trip</h3>
                        <p className="text-xs font-bold opacity-80 mt-1">Earn +10 Points instantly</p>
                    </div>
                </div>
            </BentoCard>

        </div>
    );
};
