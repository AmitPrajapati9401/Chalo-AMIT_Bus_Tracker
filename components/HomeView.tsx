
import React, { useState, useEffect } from 'react';
import { View, RecentSearch, DashboardData, UserProfile, SavedJourney, Bus, Pass } from '../types';
import { ForYouDashboard } from './ForYouDashboard';
import { RateTripModal } from './RateTripModal';
import { BrutalistButton } from './BrutalistButton';

// --- Helpers & Sub-components ---

const getTrafficLabel = (factor: number): string => {
    if (factor < 1.5) return 'Fluid';
    if (factor < 2.0) return 'Busy';
    return 'Heavy';
};

const NewsTicker: React.FC = () => {
    const newsItems = [
        "📢 Metro Line 3 trial run scheduled for next week.",
        "🌧️ Orange Alert: Heavy rains expected in Thane/Kalyan.",
        "🚌 BEST introduces 50 new electric double-decker buses.",
        "🚧 Road work on WEH causing 15 min delays.",
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % newsItems.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [newsItems.length]);

    return (
        <div className="bg-[var(--color-primary)] text-[var(--color-text-on-primary)] px-4 py-2 text-sm font-bold truncate flex items-center gap-2">
            <span className="bg-black/20 px-2 rounded text-xs uppercase tracking-wider">News</span>
            <span className="animate-fade-in-up key={index}">{newsItems[index]}</span>
        </div>
    );
}

const DashboardHeader: React.FC<{ trafficFactor: number, userName: string }> = ({ trafficFactor, userName }) => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timerId);
    }, []);

    const hours = time.getHours();
    const greeting = hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";
    
    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
                <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-1">
                    {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <h1 className="text-4xl md:text-6xl font-black text-[var(--color-foreground)] tracking-tighter leading-none">
                    {greeting},<br/><span className="text-[var(--color-primary)]">{userName.split(' ')[0]}</span>
                </h1>
            </div>
            <div className="flex items-center gap-4">
                 <div className="text-right">
                    <p className="font-mono text-2xl font-bold text-[var(--color-foreground)] leading-none">{time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    <div className="flex items-center justify-end gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)] opacity-80">
                            Traffic: {getTrafficLabel(trafficFactor)}
                        </span>
                    </div>
                 </div>
            </div>
        </div>
    );
}

interface HomeViewProps {
    setActiveView: (view: View) => void;
    trafficFactor: number;
    recentSearches: RecentSearch[];
    onReplan: (from: string, to: string) => void;
    userProfile?: UserProfile;
    savedJourneys?: SavedJourney[];
    onEarnPoints?: (points: number) => void;
    favouriteBuses?: Bus[];
    wallet: { balance: number; activePass: Pass | null };
    onSOSClick?: () => void;
    onNapGuardClick?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
    setActiveView, 
    trafficFactor, 
    recentSearches, 
    onReplan, 
    userProfile, 
    savedJourneys = [], 
    onEarnPoints, 
    favouriteBuses = [], 
    wallet,
    onSOSClick,
    onNapGuardClick
}) => {
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  // Derive saved places from profile
  const savedPlaces = {
      home: userProfile?.homeAddress || '',
      work: userProfile?.workAddress || ''
  };
  
  let smartAlert: DashboardData['smartAlert'];

  if (savedPlaces.home) {
      smartAlert = {
          title: "Bus Nearby!",
          message: "Route 356 is 1 mins away from your Home stop.",
          type: "info"
      };
  } else {
      smartAlert = trafficFactor > 1.8 ? {
          title: "Traffic Alert",
          message: "Heavy congestion reported on Western Express Highway. Expect delays.",
          type: "warning"
      } : undefined;
  }

  const upcomingEvent = {
      title: "Dentist Appointment",
      location: "Hiranandani Gardens, Powai",
      time: "4:30 PM"
  };

  const dashboardData: DashboardData = {
    userName: userProfile?.name || "Amit K.",
    smartAlert,
    upcomingEvent,
    savedPlaces,
    recentSearches: recentSearches.length > 0 ? recentSearches.map((s, i) => ({
        id: `search-${i}`,
        from: s.from,
        to: s.to,
        date: 'Recently'
    })).slice(0, 1) : [],
    favouriteBuses
  };

  const handlePlanTrip = (toLocation: string) => {
      setActiveView(View.PLAN);
  }

  const handleRateTrip = () => {
      if (onEarnPoints) {
          onEarnPoints(10); 
      }
  };

  const handleTrackBus = (bus: Bus) => {
      setActiveView(View.TRACK);
  }

  return (
    <div className="flex-grow overflow-y-auto custom-scrollbar flex flex-col">
        <NewsTicker />
        <div className="max-w-3xl mx-auto p-4 sm:p-6 pb-24 space-y-8 flex-grow">
            <section>
                <DashboardHeader trafficFactor={trafficFactor} userName={userProfile?.name || 'User'} />
            </section>
            
            <section className="space-y-6">
                {/* Main Dashboard Area */}
                <ForYouDashboard 
                    data={dashboardData} 
                    onPlanTrip={handlePlanTrip} 
                    onRateTrip={() => setIsRateModalOpen(true)}
                    onTrackBus={handleTrackBus}
                    wallet={wallet}
                    userProfile={userProfile}
                    onNavigateToProfile={() => setActiveView(View.PROFILE)}
                    onNavigateToRewards={() => setActiveView(View.REWARDS)}
                    onViewStops={() => setActiveView(View.STOPS)}
                    onChatClick={() => setActiveView(View.CHAT)}
                    onSOSClick={onSOSClick}
                    onNapGuardClick={onNapGuardClick}
                />

                {/* Quick Access Grid */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-4">Quick Access</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        <BrutalistButton onClick={() => setActiveView(View.PLAN)} className="flex flex-col items-center justify-center gap-2 !py-6">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>
                            <span>Plan</span>
                        </BrutalistButton>
                        
                        <BrutalistButton onClick={() => setActiveView(View.TRACK)} className="flex flex-col items-center justify-center gap-2 !py-6">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
                            <span>Track</span>
                        </BrutalistButton>

                        <BrutalistButton onClick={() => setActiveView(View.BOOKING)} className="flex flex-col items-center justify-center gap-2 !py-6">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3-3H5a3 3 0 0 1-3-3V9Z" /><path d="M8 6V4a2 2 0 1 1 4 0v2" /><path d="M16 6V4a2 2 0 1 0-4 0v2" /><path d="M6 14h.01" /><path d="M10 14h.01" /><path d="M14 14h.01" /></svg>
                            <span>Tickets</span>
                        </BrutalistButton>

                        <BrutalistButton onClick={() => setActiveView(View.COMMUTER_TOOLS)} className="flex flex-col items-center justify-center gap-2 !py-6">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                            <span>Toolkit</span>
                        </BrutalistButton>
                    </div>
                </div>
            </section>
        </div>
        <RateTripModal 
            isOpen={isRateModalOpen} 
            onClose={() => setIsRateModalOpen(false)} 
            onSubmit={handleRateTrip} 
        />
    </div>
  );
};
