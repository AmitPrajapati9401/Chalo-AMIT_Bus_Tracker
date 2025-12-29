import React, { useState, useEffect } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import type { Source, Alert } from '../types';
import { getServiceAlerts, getMoovitAlerts } from '../services/geminiService';

const staticAlerts: Alert[] = [
  {
    id: 1,
    type: 'diversion',
    title: 'Diversion on Route 27',
    timestamp: '2 hours ago',
    message: 'Due to roadwork on Dr. Ambedkar Road, all Route 27 buses towards CSMT are diverted via Tilak Bridge. Expect minor delays.',
  },
  {
    id: 2,
    type: 'delay',
    title: 'Heavy Traffic at Andheri',
    timestamp: '30 mins ago',
    message: 'Heavy traffic congestion reported around Andheri Station. Buses on routes 125, A-115, C-51, 356, C-505 may be delayed by up to 20 minutes.',
  },
  {
    id: 3,
    type: 'info',
    title: 'Night Bus Service Update',
    timestamp: '1 day ago',
    message: 'Weekend night bus services will be extended till 2:00 AM on Fridays and Saturdays for all major routes.',
  },
  {
    id: 4,
    type: 'resolved',
    title: 'Resolved: Waterlogging at Dadar',
    timestamp: '4 hours ago',
    message: 'Waterlogging issue at Dadar TT circle has been resolved. Bus services are back to their normal schedule.',
  },
  {
    id: 5,
    type: 'info',
    title: 'New AC Bus Fleet',
    timestamp: '3 days ago',
    message: 'A new fleet of electric AC buses has been introduced on routes C-51 and A-115 for a more comfortable journey.'
  },
  {
    id: 6,
    type: 'resolved',
    title: 'Resolved: Metro Work near Sion',
    timestamp: 'Yesterday',
    message: 'The metro construction work near Sion Circle that was causing diversions has been completed. All routes are now operating normally.'
  },
  {
    id: 7,
    type: 'delay',
    title: 'Monsoon Delays Expected',
    timestamp: '1 hour ago',
    message: 'Due to heavy rainfall forecast, expect system-wide delays of 15-30 minutes across all bus services this evening.'
  }
];

const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
    <div className={`bg-[var(--color-secondary)]/50 rounded-lg animate-pulse ${className}`} />
);

const AlertIcon: React.FC<{ type: Alert['type'] }> = ({ type }) => {
  switch (type) {
    case 'delay':
      return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
    case 'diversion':
      return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 14 20 9 15 4"></polyline><path d="M4 20v-7a4 4 0 0 1 4-4h12"></path></svg>;
    case 'info':
      return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
    case 'resolved':
      return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
    default:
      return null;
  }
};

const AlertCard: React.FC<{ alert: Alert }> = ({ alert }) => {
    const { design } = useDesign();

    const typeClasses: Record<Alert['type'], { border: string; text: string; bg: string }> = {
        delay: { border: 'border-red-500', text: 'text-red-500', bg: 'bg-red-500/10' },
        diversion: { border: 'border-yellow-500', text: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        info: { border: 'border-blue-500', text: 'text-blue-500', bg: 'bg-blue-500/10' },
        resolved: { border: 'border-green-500', text: 'text-green-500', bg: 'bg-green-500/10' },
    };

    const getCardClasses = () => {
        const base = `p-4 flex gap-4 ${design === DesignStyle.GLASSMORPHISM ? '' : typeClasses[alert.type].bg}`;
        switch (design) {
            case DesignStyle.FLAT: return `${base} rounded-lg`;
            case DesignStyle.MATERIAL3: return `${base} rounded-2xl`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-secondary)]/30 border border-[var(--color-secondary)] rounded-xl`;
            case DesignStyle.CYBERPUNK: return `p-4 flex gap-4 bg-black/50 border border-[var(--color-secondary)]`;
            default: return `${base} border-2 border-[var(--color-foreground)]`;
        }
    }
    
    return (
        <div className={`${getCardClasses()} border-l-4 ${typeClasses[alert.type].border}`}>
            <div className={`flex-shrink-0 mt-1 ${typeClasses[alert.type].text}`}>
                <AlertIcon type={alert.type} />
            </div>
            <div>
                <div className="flex justify-between items-baseline flex-wrap gap-x-2">
                    <h4 className="font-bold text-lg text-[var(--color-foreground)]">{alert.title}</h4>
                    <span className="text-xs text-[var(--color-foreground)]/70 flex-shrink-0">{alert.timestamp}</span>
                </div>
                <p className="text-[var(--color-foreground)]/90 mt-1">{alert.message}</p>
            </div>
        </div>
    );
};


export const ServiceAlertsView: React.FC = () => {
    const { design } = useDesign();

    const [generalAlerts, setGeneralAlerts] = useState<{data: {alerts: Alert[], sources: Source[]} | null, isLoading: boolean, error: string | null}>({
        data: null,
        isLoading: true,
        error: null,
    });
    
    const [moovitAlerts, setMoovitAlerts] = useState<{data: {alerts: Alert[], sources: Source[]} | null, isLoading: boolean, error: string | null}>({
        data: null,
        isLoading: true,
        error: null,
    });

    useEffect(() => {
        const fetchGeneralAlerts = async () => {
            setGeneralAlerts({ data: null, isLoading: true, error: null });
            try {
                const fetchedResult = await getServiceAlerts();
                setGeneralAlerts({ data: fetchedResult, isLoading: false, error: null });
            } catch (e: any) {
                setGeneralAlerts({ data: null, isLoading: false, error: e.message || "An unknown error occurred." });
            }
        };

        const fetchMoovitAlerts = async () => {
            setMoovitAlerts({ data: null, isLoading: true, error: null });
            try {
                const fetchedResult = await getMoovitAlerts();
                setMoovitAlerts({ data: fetchedResult, isLoading: false, error: null });
            } catch (e: any) {
                setMoovitAlerts({ data: null, isLoading: false, error: e.message || "An unknown error occurred." });
            }
        };

        fetchGeneralAlerts();
        fetchMoovitAlerts();
    }, []);

    const getHeaderClasses = () => {
        switch (design) {
            case DesignStyle.FLAT: return "bg-[var(--color-secondary)] rounded-lg";
            case DesignStyle.GLASSMORPHISM: return "bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg";
            case DesignStyle.MATERIAL3: return "bg-[var(--color-background)] rounded-2xl shadow-md";
            case DesignStyle.GHIBLI: return "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg";
            case DesignStyle.CYBERPUNK: return "bg-black/50 border border-[var(--color-primary)] scanline-container";
            default: return "bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)]";
        }
    }
      
    const getResultContainerClasses = () => {
        switch (design) {
            case DesignStyle.FLAT: return "bg-[var(--color-secondary)] rounded-lg";
            case DesignStyle.GLASSMORPHISM: return "bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg";
            case DesignStyle.MATERIAL3: return "bg-[var(--color-secondary)] rounded-2xl";
            case DesignStyle.GHIBLI: return "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg";
            case DesignStyle.CYBERPUNK: return "bg-black/50 border border-[var(--color-primary)] scanline-container";
            default: return "bg-[var(--color-background)] border-4 border-[var(--color-foreground)]";
        }
    }

    const renderResults = (title: string, state: {data: {alerts: Alert[], sources: Source[]} | null, isLoading: boolean, error: string | null}) => {
        if (state.isLoading) {
            return (
                 <div className={`${getResultContainerClasses()} p-4 space-y-4`}>
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            )
        }

        if (state.error) {
            return <div className="bg-red-800 border-2 border-white text-white font-bold p-4 text-center rounded-xl">{state.error}</div>;
        }

        if (!state.data || !state.data.alerts || state.data.alerts.length === 0) {
            return (
                <div className={`${getResultContainerClasses()} p-4`}>
                    <h3 className="text-3xl font-black text-[var(--color-primary)] font-vt323 mb-3">{title}</h3>
                    <p className="text-xl text-center text-[var(--color-foreground)]">No relevant information found.</p>
                </div>
            )
        }

        return (
             <div className="space-y-4">
                <div className={`${getResultContainerClasses()} p-4`}>
                    <h3 className="text-3xl font-black text-[var(--color-primary)] font-vt323 mb-3">{title}</h3>
                     <div className="space-y-4">
                        {state.data.alerts.map(alert => (
                            <AlertCard key={alert.id} alert={alert} />
                        ))}
                    </div>
                </div>

                 {state.data.sources.length > 0 && (
                  <div className={`${getResultContainerClasses()} p-4 mt-4`}>
                    <h3 className="text-2xl font-black text-[var(--color-primary)] font-vt323">DATA SOURCES</h3>
                    <p className="text-[var(--color-foreground)]/80 text-sm mb-2">The following web pages were consulted by the AI to generate this information.</p>
                    <ul className="list-disc list-inside text-[var(--color-foreground)] space-y-1 pl-2">
                        {state.data.sources.map((source, index) => (
                            source.web && <li key={index}><a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--color-primary)]">{source.web.title || source.web.uri}</a></li>
                        ))}
                    </ul>
                  </div>
                )}
            </div>
        )
    }

    return (
        <div className="p-4 flex-grow flex flex-col space-y-4 overflow-y-auto">
            <div className={`${getHeaderClasses()} p-4 text-center`}>
                <h2 className="text-3xl font-black text-[var(--color-foreground)] uppercase tracking-wider font-vt323">Service Alerts & Info</h2>
                <p className="text-[var(--color-foreground)]/80 mt-1">Real-time alerts and community updates.</p>
            </div>

            <div className="flex-grow pr-2">
                 <div className="space-y-6">
                    {renderResults("Latest AI-Powered Alerts", generalAlerts)}
                    {renderResults("BEST and METRO Alerts (from Moovit)", moovitAlerts)}
                    <div>
                        <h3 className="text-3xl font-black text-[var(--color-foreground)] font-vt323 mb-3">Community Alerts</h3>
                        <div className="space-y-4">
                            {staticAlerts.map(alert => (
                                <AlertCard key={alert.id} alert={alert} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};