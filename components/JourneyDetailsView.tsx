import React, { useEffect, useRef } from 'react';
import { JourneyPlan, JourneyStep, DesignStyle } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { BrutalistButton } from './BrutalistButton';

// Since Leaflet is loaded from a CDN, we declare it to satisfy TypeScript
declare const L: any;


interface JourneyDetailsViewProps {
  journey: JourneyPlan;
  onBack: () => void;
}

const JourneyStepIcon: React.FC<{ step: JourneyStep }> = ({ step }) => {
    let icon;

    switch (step.type) {
        case 'bus':
            icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"></path><circle cx="7" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle></svg>;
            break;
        case 'train':
            icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 18h2a2 2 0 0 0 2-2V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2"></path><rect x="3" y="18" width="18" height="4"></rect><line x1="8" y1="4" x2="8" y2="18"></line><line x1="16" y1="4" x2="16" y2="18"></line><line x1="3" y1="12" x2="21" y2="12"></line></svg>;
            break;
        case 'walk':
             icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"></circle><path d="M12 22v-6l-4 4-2-2 4-4-4-4 2-2 4 4V7"></path></svg>;
            break;
        case 'ride-share':
             icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15.6c.4-1 .8-2.2.8-3.6 0-4.4-3.6-8-8-8s-8 3.6-8 8c0 1.4.4 2.6.8 3.6"/><path d="m5 16 1 1 2-2"/><path d="M15 17a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Z"/><path d="M6.8 13.8c.3-.2.6-.4.8-.7"/><path d="M16.4 13.1c.2.3.4.5.6.7"/></svg>;
            break;
        case 'start':
            icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle></svg>;
            break;
        case 'end':
             icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
            break;
        default:
            icon = <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24" fill="currentColor"><circle cx="12" cy="12" r="10"></circle></svg>;
    }

    return <div className="text-[var(--color-primary)]">{icon}</div>;
};


export const JourneyDetailsView: React.FC<JourneyDetailsViewProps> = ({ journey, onBack }) => {
    const { design } = useDesign();
    const mapRef = useRef<any>(null);
    const mapContainerRef = useRef<HTMLDivElement>(null);

    const stopPositions = journey.structuredSteps?.map(s => s.stop?.position).filter(Boolean) as { lat: number, lng: number }[] || [];

    useEffect(() => {
        if (mapContainerRef.current && !mapRef.current) {
            const map = L.map(mapContainerRef.current);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);
            mapRef.current = map;
            
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }

        if (mapRef.current && stopPositions.length > 0) {
            // Clear previous layers
             mapRef.current.eachLayer((layer: any) => {
                 // A simple way to check if it's a feature layer and not a tile layer
                if (layer.options && layer.options.pane === 'markerPane' || layer.options.pane === 'overlayPane') {
                    mapRef.current.removeLayer(layer);
                }
            });

            const latLngs = stopPositions.map(p => [p.lat, p.lng]);
            
            if (latLngs.length > 1) {
                const bounds = L.latLngBounds(latLngs);
                mapRef.current.fitBounds(bounds, { padding: [50, 50] });
                L.polyline(latLngs, { color: 'var(--color-primary)', weight: 5 }).addTo(mapRef.current);
            } else if (latLngs.length === 1) {
                mapRef.current.setView(latLngs[0], 15);
            }
            
            const busStopSVG = `<svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg" style="color: var(--color-foreground);">
<path d="M5 32H3V4H5V32Z" fill="currentColor"/>
<path d="M1 4H7V2H1V4Z" fill="currentColor"/>
<path d="M7 2H21V12L14 18L7 12V2Z" fill="#D93025"/>
<rect x="9" y="4" width="10" height="6" fill="white"/>
</svg>`;
            const busStopIcon = L.divIcon({
                html: busStopSVG,
                className: '',
                iconSize: [24, 32],
                iconAnchor: [12, 32],
            });

            journey.structuredSteps?.forEach(step => {
                if(step.stop?.position){
                    L.marker([step.stop.position.lat, step.stop.position.lng], { icon: busStopIcon })
                    .addTo(mapRef.current)
                    .bindPopup(`<b>${step.stop.name}</b><br>${step.description}`);
                }
            });
        }
    }, [journey, stopPositions]);


    const getContainerClasses = (type: 'map' | 'details') => {
        const base = "p-4";
        const styles = {
            [DesignStyle.FLAT]: `bg-[var(--color-secondary)]/50 rounded-lg`,
            [DesignStyle.MATERIAL3]: `bg-[var(--color-background)] rounded-2xl shadow-lg`,
            [DesignStyle.GLASSMORPHISM]: `bg-black/25 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg`,
            [DesignStyle.GHIBLI]: `bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-xl shadow-md`,
            [DesignStyle.NEUBRUTALISM]: `bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)]`,
            [DesignStyle.CYBERPUNK]: `bg-black/50 border border-[var(--color-primary)]`,
        };
        const common = styles[design] || styles[DesignStyle.NEUBRUTALISM];

        switch(type){
            case 'map': return `h-64 md:h-80 relative overflow-hidden ${common}`;
            case 'details': return `flex-grow ${base} ${common}`;
        }
    };
    
    return (
        <div className="p-4 flex-grow flex flex-col space-y-4 overflow-y-auto">
             <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-[var(--color-primary)] font-vt323">Journey Details</h2>
                <BrutalistButton onClick={onBack}>&larr; Back to Planner</BrutalistButton>
            </div>

            <div className={getContainerClasses('map')}>
                <div ref={mapContainerRef} className="w-full h-full" />
            </div>

            <div className={getContainerClasses('details')}>
                <h3 className="text-2xl font-black text-[var(--color-foreground)] mb-4">{journey.routeName}</h3>
                <ul className="space-y-1">
                    {journey.structuredSteps?.map((step, index) => (
                         <li key={index} className="flex items-start gap-4 py-2">
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[var(--color-background)] rounded-full border-2 border-[var(--color-secondary)]">
                                    <JourneyStepIcon step={step} />
                                </div>
                                {index < journey.structuredSteps!.length - 1 && (
                                    <div className="w-px h-8 bg-[var(--color-foreground)]/30 my-1"></div>
                                )}
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-foreground)]">{step.description}</p>
                                {step.stop && <p className="text-sm text-[var(--color-foreground)]/80">{step.stop.name}</p>}
                                {step.cost && <p className="text-sm font-bold text-[var(--color-primary)]">{step.provider} - {step.cost}</p>}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
