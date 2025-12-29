
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { AdvancedJourneyPlanner } from './components/AdvancedJourneyPlanner';
import { BusComparison } from './components/BusComparison';
import { HomeView } from './components/HomeView';
import { ServiceAlertsView } from './components/ServiceAlertsView';
import { HistoryView } from './components/HistoryView';
import { LiveTrackingMap } from './components/LiveTrackingMap';
import { BookingView } from './components/BookingView';
import { GeneratedTicketView } from './components/GeneratedTicketView';
import { LostPropertyView } from './components/LostPropertyView';
import { FeedbackView } from './components/FeedbackView';
import { ContactUsView } from './components/ContactUsView';
import { ExploreView } from './components/ExploreView';
import { JourneyDetailsView } from './components/JourneyDetailsView';
import { HelpView } from './components/HelpView';
import { FloatingNavPanel } from './components/FloatingNavPanel';
import { WalletView } from './components/WalletView';
import { LingoLeap } from './components/LingoLeap';
import { CarbonFootprintView } from './components/CarbonFootprintView';
import { RewardsView } from './components/RewardsView';
import { CommunityTours } from './components/CommunityTours';
import { CommunityGallery } from './components/CommunityGallery';
import { TimetableView } from './components/TimetableView';
import { ProfileView } from './components/ProfileView';
import { PermissionsView } from './components/PermissionsView';
import { NotificationSettingsView } from './components/NotificationSettingsView';
import { FavouritesView } from './components/FavouritesView';
import { ARView } from './components/ARView';
import { ChatView } from './components/ChatView';
import { GamesHub } from './components/GamesHub';
import { SOSOverlay } from './components/SOSOverlay';
import { NapGuardOverlay } from './components/NapGuardOverlay';
import { FareCalculatorView } from './components/FareCalculatorView';
import { CommuterToolsView } from './components/CommuterToolsView';
import { Onboarding } from './components/Onboarding';
import { GlassmorphismBackground } from './components/GlassmorphismBackground';
import { View, type TicketDetails, type Bus, type SavedJourney, type JourneyPlan, type BusSearchResult, type RecentSearch, type CommunityReport, type Transaction, type Pass, type UserProfile, type FavoriteStop } from './types';
import { busStops, routeDefinitions as initialRouteDefinitions, busSearchResults } from './data/transitData';
import { BrutalistButton } from './components/BrutalistButton';

const TIME_PER_SEGMENT = 4;
const SIMULATION_INTERVAL = 5000;

const loadState = <T,>(key: string, defaultValue: T): T => {
    try {
        const stored = localStorage.getItem(key);
        if (stored) return JSON.parse(stored);
    } catch (e) {
        console.error(`Failed to load ${key}`, e);
    }
    return defaultValue;
};

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<View>(View.HOME);
    const [buses, setBuses] = useState<Bus[]>([]);
    const [trafficFactor, setTrafficFactor] = useState(1.2);
    const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('hasOnboarded'));

    const [ticketDetails, setTicketDetails] = useState<TicketDetails | null>(() => loadState('transitTicketDetails', null));
    const [savedJourneys, setSavedJourneys] = useState<SavedJourney[]>(() => loadState('savedJourneys', []));
    const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(() => loadState('recentSearches', []));
    const [favouriteBuses, setFavouriteBuses] = useState<Bus[]>(() => loadState('favouriteBuses', []));
    const [favouriteStops, setFavouriteStops] = useState<FavoriteStop[]>(() => loadState('favouriteStops', []));
    
    const [wallet, setWallet] = useState<{ balance: number; transactions: Transaction[] }>(() => loadState('wallet', {
        balance: 250.00,
        transactions: []
    }));

    const [activePass, setActivePass] = useState<Pass | null>(() => loadState<Pass | null>('activePass', null));

    const [userProfile, setUserProfile] = useState<UserProfile>(() => loadState('userProfile', {
        name: 'Amit K.',
        email: 'amit.k@example.com',
        points: 1250,
        level: 5,
        dailyStreak: 3,
        lastLogin: new Date().toISOString(),
        mostUsedRoute: 'A-115',
        totalDistance: 45.2,
        steps: 8500,
        contacts: []
    }));

    const [journeyToReplan, setJourneyToReplan] = useState<{from: string, to: string} | null>(null);
    const [selectedJourneyPlanForDetails, setSelectedJourneyPlanForDetails] = useState<JourneyPlan | null>(null);
    const [isSOSActive, setIsSOSActive] = useState(false);
    const [isNapGuardActive, setIsNapGuardActive] = useState(false);
    const [routeDefinitions, setRouteDefinitions] = useState(initialRouteDefinitions);

    // Live Simulator
    useEffect(() => {
        const interval = setInterval(() => {
            setTrafficFactor(1 + Math.random() * 1.5);
            setBuses(currentBuses =>
                currentBuses.map(bus => {
                    const routePath = routeDefinitions[bus.id];
                    if (!routePath || routePath.length === 0) return bus;

                    let { currentTargetIndex, direction, eta, position } = bus;
                    eta -= SIMULATION_INTERVAL / (60 * 1000) / trafficFactor;

                    if (eta <= 0) {
                        currentTargetIndex += direction;
                        if (currentTargetIndex >= routePath.length) {
                            currentTargetIndex = routePath.length - 2;
                            direction = -1;
                        } else if (currentTargetIndex < 0) {
                            currentTargetIndex = 1;
                            direction = 1;
                        }
                        eta = TIME_PER_SEGMENT;
                    }

                    const prevStopIndex = direction === 1 ? currentTargetIndex - 1 : currentTargetIndex;
                    const nextStopIndex = direction === 1 ? currentTargetIndex : currentTargetIndex - 1;
                    const prevStop = busStops.find(s => s.id === routePath[Math.max(0, Math.min(prevStopIndex, routePath.length -1))]);
                    const nextStop = busStops.find(s => s.id === routePath[Math.max(0, Math.min(nextStopIndex, routePath.length -1))]);

                    if (prevStop && nextStop) {
                        const progress = 1 - (eta / TIME_PER_SEGMENT);
                        position = {
                            lat: prevStop.position.lat + (nextStop.position.lat - prevStop.position.lat) * progress,
                            lng: prevStop.position.lng + (nextStop.position.lng - prevStop.position.lng) * progress,
                        };
                    }

                    return { ...bus, position, eta, currentTargetIndex, direction, status: trafficFactor > 1.8 ? 'Delayed' : 'On Time' };
                })
            );
        }, SIMULATION_INTERVAL);
        return () => clearInterval(interval);
    }, [trafficFactor, routeDefinitions]);

    const handleOnboardingComplete = () => {
        localStorage.setItem('hasOnboarded', 'true');
        setShowOnboarding(false);
    };

    const handleUpdateProfile = (profile: UserProfile) => {
        setUserProfile(profile);
        localStorage.setItem('userProfile', JSON.stringify(profile));
    };

    const toggleFavouriteBus = (bus: Bus) => {
        const updated = favouriteBuses.find(b => b.id === bus.id) 
            ? favouriteBuses.filter(b => b.id !== bus.id) 
            : [...favouriteBuses, bus];
        setFavouriteBuses(updated);
        localStorage.setItem('favouriteBuses', JSON.stringify(updated));
    };

    const addBusToSimulation = useCallback((busInfo: BusSearchResult) => {
        if (buses.some(b => b.id === busInfo.id)) return;
        const routePath = routeDefinitions[busInfo.id] || [busStops[0].id, busStops[1].id];
        const newBus: Bus = {
            id: busInfo.id,
            route: busInfo.route,
            firstStop: busInfo.firstStop,
            lastStop: busInfo.lastStop,
            position: busStops.find(s => s.id === routePath[0])?.position || { lat: 0, lng: 0 },
            eta: TIME_PER_SEGMENT,
            occupancy: Math.random() * 80 + 10,
            currentTargetIndex: 1,
            direction: 1,
            status: 'On Time',
        };
        setBuses(prev => [...prev, newBus]);
    }, [buses, routeDefinitions]);

    const handleEarnPoints = (points: number) => {
        setUserProfile(prev => ({ ...prev, points: prev.points + Math.floor(points) }));
    };

    const renderView = () => {
        switch (activeView) {
            case View.HOME: 
                return <HomeView setActiveView={setActiveView} trafficFactor={trafficFactor} recentSearches={recentSearches} onReplan={(f,t) => { setJourneyToReplan({from:f, to:t}); setActiveView(View.PLAN); }} userProfile={userProfile} favouriteBuses={favouriteBuses} wallet={{ balance: wallet.balance, activePass }} onSOSClick={() => setIsSOSActive(true)} onNapGuardClick={() => setIsNapGuardActive(true)} onEarnPoints={handleEarnPoints} />;
            case View.COMPARE: 
                return <BusComparison buses={buses} trafficFactor={trafficFactor} addBusToSimulation={addBusToSimulation} favouriteBuses={favouriteBuses} onToggleFavourite={toggleFavouriteBus} />;
            case View.TRACK: 
                return <LiveTrackingMap buses={buses} busStops={busStops} routeDefinitions={routeDefinitions} timePerSegment={TIME_PER_SEGMENT} trafficFactor={trafficFactor} busSearchResults={busSearchResults} />;
            case View.PLAN: 
                return <AdvancedJourneyPlanner addBusToSimulation={addBusToSimulation} buses={buses} busStops={busStops} routeDefinitions={routeDefinitions} setActiveView={setActiveView} saveJourney={(f,t,p) => setSavedJourneys(prev => [{id:Date.now().toString(),from:f,to:t,plans:p,savedAt:new Date().toLocaleString()},...prev].slice(0,10))} addRecentSearch={(f,t) => setRecentSearches(prev => [{from:f,to:t},...prev.filter(s=>s.from!==f||s.to!==t)].slice(0,5))} onViewDetails={(p: any) => { setSelectedJourneyPlanForDetails(p); setActiveView(View.JOURNEY_DETAILS); }} initialFrom={journeyToReplan?.from} initialTo={journeyToReplan?.to} onPlanInitiated={() => setJourneyToReplan(null)} />;
            case View.BOOKING: 
                return <BookingView setActiveView={setActiveView} setTicketDetails={setTicketDetails} />;
            case View.TICKET: 
                return <GeneratedTicketView ticketDetails={ticketDetails} setActiveView={setActiveView} />;
            case View.ALERTS: 
                return <ServiceAlertsView />;
            case View.HISTORY: 
                return <HistoryView journeys={savedJourneys} onReplan={(f,t)=>{setJourneyToReplan({from:f,to:t}); setActiveView(View.PLAN);}} onDelete={id=>setSavedJourneys(p=>p.filter(j=>j.id!==id))} onClearAll={()=>setSavedJourneys([])} setActiveView={setActiveView} />;
            case View.STOPS:
            case View.EXPLORE: 
                return <ExploreView buses={buses} busStops={busStops} routeDefinitions={routeDefinitions} timePerSegment={TIME_PER_SEGMENT} trafficFactor={trafficFactor} setActiveView={setActiveView} addBusToSimulation={addBusToSimulation} onReportSubmit={(id,r)=>handleEarnPoints(20)} favouriteStops={favouriteStops} onToggleFavouriteStop={s=>setFavouriteStops(p=>p.find(x=>x.id===s.id)?p.filter(x=>x.id!==s.id):[...p,s])} />;
            case View.WALLET: 
                return <WalletView wallet={wallet} onTopUp={a=>setWallet(p=>({balance:p.balance+a,transactions:[{id:Date.now().toString(),description:'Top up',amount:a,type:'credit',timestamp:new Date().toISOString()},...p.transactions]}))} activePass={activePass} onBuyPass={(t,p)=>{if(wallet.balance<p)return; setWallet(prev=>({balance:prev.balance-p,transactions:[{id:Date.now().toString(),description:`Buy ${t} Pass`,amount:p,type:'debit',timestamp:new Date().toISOString()},...prev.transactions]})); setActivePass({type:t,validUntil:new Date(Date.now()+86400000*(t==='Daily'?1:t==='Weekly'?7:30)).toISOString()});}} onGiftPass={(t,p,r)=>{if(wallet.balance<p)return; setWallet(prev=>({balance:prev.balance-p,transactions:[{id:Date.now().toString(),description:`Gift ${t} Pass`,amount:p,type:'debit',timestamp:new Date().toISOString()},...prev.transactions]})); alert('Gifted!');}} />;
            case View.PROFILE: 
                return <ProfileView userProfile={userProfile} onUpdateProfile={handleUpdateProfile} />;
            case View.CHAT: 
                return <ChatView />;
            case View.GAMES: 
                return <GamesHub />;
            case View.REWARDS:
                return <RewardsView userProfile={userProfile} />;
            case View.TOURS:
                return <CommunityTours />;
            case View.GALLERY:
                return <CommunityGallery />;
            case View.CARBON_FOOTPRINT:
                return <CarbonFootprintView journeys={savedJourneys} onBack={() => setActiveView(View.HOME)} steps={userProfile.steps} />;
            case View.LINGO:
                return <LingoLeap onBack={() => setActiveView(View.HOME)} />;
            case View.TIMETABLE:
                return <TimetableView />;
            case View.AR:
                return <ARView onBack={() => setActiveView(View.HOME)} />;
            case View.FAVOURITES:
                return <FavouritesView favouriteBuses={favouriteBuses} favouriteStops={favouriteStops} onRemoveBus={toggleFavouriteBus} onRemoveStop={(id) => setFavouriteStops(prev => prev.filter(s => s.id !== id))} onTrackBus={(bus) => { setActiveView(View.TRACK); }} />;
            case View.PERMISSIONS:
                return <PermissionsView />;
            case View.NOTIFICATIONS:
                return <NotificationSettingsView />;
            case View.LOST_PROPERTY:
                return <LostPropertyView />;
            case View.FEEDBACK:
                return <FeedbackView />;
            case View.CONTACT_US:
                return <ContactUsView />;
            case View.JOURNEY_DETAILS:
                return selectedJourneyPlanForDetails ? <JourneyDetailsView journey={selectedJourneyPlanForDetails} onBack={() => setActiveView(View.PLAN)} /> : <HomeView setActiveView={setActiveView} trafficFactor={trafficFactor} recentSearches={recentSearches} onReplan={()=>{}} wallet={{ balance: wallet.balance, activePass }} />;
            case View.FARE_CALCULATOR: 
                return <FareCalculatorView />;
            case View.COMMUTER_TOOLS: 
                return <CommuterToolsView />;
            case View.HELP: 
                return <HelpView />;
            default: 
                return <HomeView setActiveView={setActiveView} trafficFactor={trafficFactor} recentSearches={recentSearches} onReplan={()=>{}} wallet={{ balance: wallet.balance, activePass }} />;
        }
    };

    return (
        <div className="flex flex-col h-screen overflow-hidden" style={{ color: 'var(--color-foreground)' }}>
            {showOnboarding && <Onboarding onComplete={handleOnboardingComplete} />}
            <GlassmorphismBackground />
            
            <Header onSOSClick={() => setIsSOSActive(true)} />
            <main className="flex-grow flex flex-col overflow-hidden relative z-10">
                <div className="animate-entry h-full flex flex-col" key={activeView}>
                    {renderView()}
                </div>
            </main>
            <FloatingNavPanel activeView={activeView} setActiveView={setActiveView} />
            
            <SOSOverlay isOpen={isSOSActive} onClose={() => setIsSOSActive(false)} contacts={userProfile.contacts} />
            <NapGuardOverlay isOpen={isNapGuardActive} onClose={() => setIsNapGuardActive(false)} />
        </div>
    );
};

export default App;
