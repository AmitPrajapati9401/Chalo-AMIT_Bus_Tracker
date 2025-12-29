import React, { useState } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { View, TicketDetails, DesignStyle, BusSearchResult } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { SearchableSelect } from './SearchableSelect';
import { findBusRoutes, getBusDetails, getFareDetails } from '../services/geminiService';

interface BookingViewProps {
  setActiveView: (view: View) => void;
  setTicketDetails: (details: TicketDetails) => void;
}

const SwapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" className="text-[var(--color-foreground)]">
      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20.5 14.99l-5.01 5.02M3.5 14.99h17M3.5 9.01l5.01-5.02M20.5 9.01h-17"></path>
    </svg>
);


export const BookingView: React.FC<BookingViewProps> = ({ setActiveView, setTicketDetails }) => {
    const [route, setRoute] = useState<BusSearchResult | null>(null);
    const [stops, setStops] = useState<string[]>([]);
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [includeCityCommute, setIncludeCityCommute] = useState(false);
    const { design } = useDesign();

    const handleRouteSelect = async (selectedRoute: BusSearchResult) => {
        setRoute(selectedRoute);
        setFrom('');
        setTo('');
        setStops([]);
        setError(null);
        setIsLoading(true);
        try {
            const { details } = await getBusDetails(selectedRoute.route);
            if (details && details.stops) {
                setStops(details.stops);
            }
        } catch (e: any) {
            setError("Could not fetch stops for this route.");
        } finally {
            setIsLoading(false);
        }
    };

    const searchStopsForRoute = async (query: string): Promise<{name: string}[]> => {
        if (!route) return [];
        return stops
            .filter(stop => stop.toLowerCase().includes(query.toLowerCase()))
            .map(stop => ({ name: stop }));
    };

    const handleSwap = () => {
        const temp = from;
        setFrom(to);
        setTo(temp);
    };

    const handleGetTicket = async () => {
        if (!route || !from || !to) {
            alert("Please select a route, 'From' and 'To' locations.");
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const { fare } = await getFareDetails(route.route, from, to);
            
            const now = new Date();
            const busNo = `MH 01 ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${String(Math.floor(1000 + Math.random() * 9000))}`;
            const conductorId = `C-${Math.floor(10000 + Math.random() * 90000)}`;
            const ticketNumber = `BSTMUM-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

            const ticket: TicketDetails = {
                from,
                to,
                date: now.toLocaleDateString('en-GB'),
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
                ticketNumber: ticketNumber,
                price: fare,
                passenger: { adults: 1, children: 0 },
                via: route.route,
                journeyType: 'SINGLE',
                busNo: busNo,
                conductorId: conductorId,
            };

            // Save to localStorage for offline access
            try {
                localStorage.setItem('transitTicketDetails', JSON.stringify(ticket));
            } catch (e) {
                console.error("Failed to save ticket to localStorage", e);
            }

            setTicketDetails(ticket);
            setActiveView(View.TICKET);

        } catch (e: any) {
            setError(`Failed to get ticket: ${e.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const getContainerClasses = () => {
        switch (design) {
            case DesignStyle.FLAT:
                return "w-full max-w-md bg-[var(--color-secondary)] rounded-lg";
            case DesignStyle.GLASSMORPHISM:
                return "w-full max-w-md bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg";
            case DesignStyle.GHIBLI:
                return "w-full max-w-md bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg";
            case DesignStyle.MATERIAL3:
                return "w-full max-w-md bg-[var(--color-background)] rounded-3xl p-6 shadow-xl";
            default:
                return "w-full max-w-md bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)]";
        }
    }
      
    const getSwapButtonClasses = () => {
        switch (design) {
            case DesignStyle.FLAT:
                return "p-2 border border-[var(--color-foreground)]/20 bg-[var(--color-background)] rounded-md";
            case DesignStyle.GLASSMORPHISM:
                return "p-2 border border-white/20 bg-white/10 rounded-lg";
            case DesignStyle.GHIBLI:
                return "p-2 border border-[var(--color-secondary)] bg-[var(--color-background)] rounded-lg";
            case DesignStyle.MATERIAL3:
                return "p-2 border border-[var(--color-primary)]/20 bg-[var(--color-secondary)] rounded-full";
            default:
                return "p-2 border-2 border-[var(--color-foreground)] bg-[var(--color-background)]";
        }
    }

    return (
        <div className="p-4 flex-grow flex flex-col justify-center items-center overflow-y-auto">
            <div className={`${getContainerClasses()} p-6 flex flex-col gap-4 my-4`}>
                 <SearchableSelect<BusSearchResult>
                    label="Route No"
                    variant="booking"
                    onSearch={findBusRoutes}
                    displayFn={(bus) => `${bus.route} (${bus.firstStop} - ${bus.lastStop})`}
                    placeholder="Search for a bus route"
                    onSelect={handleRouteSelect}
                    onClear={() => {
                        setRoute(null);
                        setStops([]);
                        setFrom('');
                        setTo('');
                    }}
                />

                <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center mt-2 pt-6">
                        <div className="w-4 h-4 rounded-full border-2 border-[var(--color-primary)] bg-transparent"></div>
                        <div className="w-px h-16 border-l-2 border-dashed border-[var(--color-foreground)]/50 my-1"></div>
                        <div className="w-4 h-4 rounded-full bg-[var(--color-primary)]"></div>
                    </div>
                    <div className="flex-grow">
                        <SearchableSelect<{name: string}>
                            label="From"
                            variant="booking"
                            onSearch={searchStopsForRoute}
                            displayFn={(item) => item.name}
                            placeholder="Your Location"
                            onSelect={(item) => setFrom(item.name)}
                            onInputChange={(value) => setFrom(value)}
                            onClear={() => setFrom('')}
                            initialValue={from}
                            disabled={!route || isLoading}
                        />
                        <div className="mt-4">
                             <SearchableSelect<{name: string}>
                                label="To"
                                variant="booking"
                                onSearch={searchStopsForRoute}
                                displayFn={(item) => item.name}
                                placeholder="Your Destination"
                                onSelect={(item) => setTo(item.name)}
                                onInputChange={(value) => setTo(value)}
                                onClear={() => setTo('')}
                                initialValue={to}
                                disabled={!route || isLoading}
                            />
                        </div>
                    </div>
                     <button onClick={handleSwap} className={`${getSwapButtonClasses()} mt-16 self-start`}>
                        <SwapIcon />
                    </button>
                </div>
                
                {error && <p className="text-center text-red-500 font-bold">{error}</p>}

                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between py-2">
                    <label htmlFor="city-commute" className="flex items-center gap-2 text-[var(--color-foreground)] font-bold">
                        Include city commute options
                        <div className="relative group">
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24" fill="currentColor" className="text-[var(--color-foreground)] opacity-50">
                                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                                <path d="M12 7v6" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                <path d="M12 16.02h.01" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                             </svg>
                        </div>
                    </label>
                    <input
                        id="city-commute"
                        type="checkbox"
                        checked={includeCityCommute}
                        onChange={(e) => setIncludeCityCommute(e.target.checked)}
                        className="custom-checkbox"
                    />
                </div>

                <BrutalistButton onClick={handleGetTicket} disabled={isLoading} className="w-full !text-xl !py-4">
                    {isLoading ? 'Getting Ticket...' : 'Get Ticket'}
                </BrutalistButton>
            </div>
        </div>
    );
};
