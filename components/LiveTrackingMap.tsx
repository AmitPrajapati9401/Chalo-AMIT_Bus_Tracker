
import React, { useMemo, useState, useEffect, useRef } from 'react';
import { DesignStyle, type Bus, type BusStop, type BusSearchResult } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { StyledCheckbox } from './StyledCheckbox';
import { BrutalistButton } from './BrutalistButton';

// Since Leaflet is loaded from a CDN, we declare it to satisfy TypeScript
declare const L: any;

interface LiveTrackingMapProps {
  buses: Bus[];
  busStops: BusStop[];
  routeDefinitions: Record<string, string[]>;
  timePerSegment: number;
  trafficFactor: number;
  busSearchResults: BusSearchResult[];
}

// --- Icons ---
const LayersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>;
const NavigationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"></path><circle cx="7" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle></svg>;
const StopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 20h-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2Z"></path><path d="M9 4V2"></path><path d="M15 4V2"></path><path d="m9 20-3-3"></path><path d="m15 20 3-3"></path><path d="M12 12V6"></path></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;

// --- Helpers ---
const stringToColor = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xFF;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
};

const getOccupancyColor = (occupancy: number) => {
    if (occupancy < 50) return '#22c55e'; // green-500
    if (occupancy < 80) return '#f97316'; // orange-500
    return '#ef4444'; // red-500
};

// --- Custom Hooks / Logic ---
const calculateRouteAwareEta = (
    bus: Bus,
    targetStopId: string,
    routeDefinitions: Record<string, string[]>,
    timePerSegment: number,
    trafficFactor: number
): number | null => {
    const routePath = routeDefinitions[bus.id];
    if (!routePath) return null;

    const targetStopOnRouteIndex = routePath.indexOf(targetStopId);
    if (targetStopOnRouteIndex === -1) return null;

    if (bus.direction === 1 && targetStopOnRouteIndex < bus.currentTargetIndex) return null;
    if (bus.direction === -1 && targetStopOnRouteIndex > bus.currentTargetIndex - 1) return null;

    const etaToNextStop = bus.eta;
    
    let segmentsToTravel: number;
    if (bus.direction === 1) {
        segmentsToTravel = targetStopOnRouteIndex - bus.currentTargetIndex;
    } else {
        segmentsToTravel = (bus.currentTargetIndex - 1) - targetStopOnRouteIndex;
    }

    if (segmentsToTravel < 0) return null;

    const futureSegmentsTime = segmentsToTravel * timePerSegment * trafficFactor;
    const totalEta = etaToNextStop + futureSegmentsTime;
    
    return Math.round(totalEta);
};

// --- Sub-Components ---

const MapControls: React.FC<{
    onToggleStops: () => void;
    stopsVisible: boolean;
    onCenterUser: () => void;
    onToggleRoutes: () => void;
}> = ({ onToggleStops, stopsVisible, onCenterUser, onToggleRoutes }) => {
    const { design } = useDesign();

    const getButtonClasses = (isActive = false) => {
        const base = "p-3 rounded-full shadow-lg transition-all active:scale-95 flex items-center justify-center";
        
        switch (design) {
            case DesignStyle.NEUBRUTALISM:
                return `${base} ${isActive ? 'bg-[var(--color-primary)] text-black' : 'bg-white text-black'} border-2 border-black shadow-[4px_4px_0_black] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0_black] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]`;
            case DesignStyle.CYBERPUNK:
                return `${base} ${isActive ? 'bg-[var(--color-primary)] text-black' : 'bg-black text-[var(--color-primary)]'} border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} ${isActive ? 'bg-white/30' : 'bg-black/40'} text-white backdrop-blur-md border border-white/20 hover:bg-white/20`;
            case DesignStyle.MATERIAL3:
                return `${base} ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-secondary)] text-[var(--color-foreground)]'} rounded-2xl`;
            default:
                return `${base} ${isActive ? 'bg-[var(--color-primary)] text-white' : 'bg-white text-gray-700'} border border-gray-200`;
        }
    };

    return (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 z-[1000] pointer-events-none">
            {/* Pointer events auto enables clicking on buttons while container lets clicks pass through to map */}
            <div className="pointer-events-auto flex gap-3 p-2 rounded-full backdrop-blur-sm bg-black/10 dark:bg-white/5 border border-white/10">
                <button onClick={onToggleRoutes} className={getButtonClasses()} title="Filter Routes">
                    <FilterIcon />
                </button>
                <button onClick={onCenterUser} className={getButtonClasses()} title="My Location">
                    <NavigationIcon />
                </button>
                <button onClick={onToggleStops} className={getButtonClasses(stopsVisible)} title="Toggle Stops">
                    <StopIcon />
                </button>
            </div>
        </div>
    );
};

const RouteDrawer: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    busSearchResults: BusSearchResult[];
    selectedRoutes: Record<string, boolean>;
    onRouteToggle: (routeId: string, checked: boolean) => void;
    routeColors: Record<string, string>;
}> = ({ isOpen, onClose, busSearchResults, selectedRoutes, onRouteToggle, routeColors }) => {
    const { design } = useDesign();

    const getDrawerClasses = () => {
        const base = "absolute top-4 right-4 bottom-24 w-72 z-[1001] transition-transform duration-300 transform flex flex-col";
        const themeStyle = (() => {
            switch(design) {
                case DesignStyle.NEUBRUTALISM: return "bg-[var(--color-background)] border-4 border-black shadow-[8px_8px_0_black]";
                case DesignStyle.CYBERPUNK: return "bg-black/90 border border-[var(--color-primary)] shadow-[0_0_20px_var(--color-primary)]";
                case DesignStyle.GLASSMORPHISM: return "bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl";
                case DesignStyle.MATERIAL3: return "bg-[var(--color-background)] rounded-3xl shadow-xl";
                default: return "bg-[var(--color-background)] rounded-xl shadow-xl border border-[var(--color-foreground)]/10";
            }
        })();
        
        return `${base} ${themeStyle} ${isOpen ? 'translate-x-0' : 'translate-x-[120%]'}`;
    };

    return (
        <div className={getDrawerClasses()}>
            <div className="p-4 border-b border-[var(--color-foreground)]/10 flex justify-between items-center">
                <h3 className="font-black uppercase tracking-wider text-[var(--color-foreground)]">Active Routes</h3>
                <button onClick={onClose} className="p-1 hover:bg-[var(--color-secondary)]/20 rounded-full transition-colors text-[var(--color-foreground)]"><XIcon /></button>
            </div>
            <div className="flex-grow overflow-y-auto p-2 custom-scrollbar">
                {busSearchResults.map(route => (
                    <label key={route.id} className="flex items-center gap-3 p-3 hover:bg-[var(--color-secondary)]/10 rounded-lg cursor-pointer transition-colors group">
                        <div className="relative">
                            <input 
                                type="checkbox" 
                                checked={!!selectedRoutes[route.id]} 
                                onChange={(e) => onRouteToggle(route.id, e.target.checked)}
                                className="peer sr-only"
                            />
                            <div className={`w-5 h-5 rounded border-2 border-[var(--color-foreground)]/40 peer-checked:bg-[var(--color-primary)] peer-checked:border-[var(--color-primary)] transition-all flex items-center justify-center`}>
                                <svg className="w-3 h-3 text-[var(--color-text-on-primary)] opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </div>
                        </div>
                        <div className="flex-grow">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: routeColors[route.id] }}></span>
                                <span className="font-bold text-sm text-[var(--color-foreground)]">{route.route}</span>
                            </div>
                            <p className="text-[10px] text-[var(--color-foreground)]/60 truncate w-40">{route.firstStop} ↔ {route.lastStop}</p>
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
}

const DetailSheet: React.FC<{
    selectedEntity: { type: 'bus' | 'stop', data: any } | null;
    onClose: () => void;
    arrivals?: { bus: Bus; eta: number }[];
}> = ({ selectedEntity, onClose, arrivals }) => {
    const { design } = useDesign();

    if (!selectedEntity) return null;

    const getSheetClasses = () => {
        const base = "absolute bottom-4 left-4 right-4 z-[1002] p-5 transition-all duration-300 animate-slide-up origin-bottom";
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-4 border-black shadow-[8px_8px_0_black] text-[var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/90 border-t-2 border-[var(--color-primary)] shadow-[0_0_30px_var(--color-primary)] text-[var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl text-white`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-3xl shadow-2xl text-[var(--color-foreground)] pb-8`;
            default: return `${base} bg-[var(--color-background)] rounded-2xl shadow-2xl border border-[var(--color-foreground)]/10 text-[var(--color-foreground)]`;
        }
    };

    const isBus = selectedEntity.type === 'bus';
    const data = selectedEntity.data;

    return (
        <div className={getSheetClasses()}>
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${isBus ? 'bg-yellow-400 text-black' : 'bg-blue-500 text-white'}`}>
                        {isBus ? <BusIcon /> : <StopIcon />}
                    </div>
                    <div>
                        <h2 className="text-2xl font-black uppercase leading-none">{isBus ? data.route : data.name}</h2>
                        <p className="text-sm font-bold opacity-60 mt-1">{isBus ? `Towards ${data.direction === 1 ? data.lastStop : data.firstStop}` : 'Bus Stop'}</p>
                    </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-[var(--color-foreground)]/10 rounded-full transition-colors">
                    <XIcon />
                </button>
            </div>

            {isBus ? (
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-[var(--color-secondary)]/10 rounded-lg border border-[var(--color-foreground)]/5">
                        <p className="text-xs font-bold uppercase opacity-50 mb-1">Status</p>
                        <p className={`text-lg font-black ${data.status === 'Delayed' ? 'text-red-500' : 'text-green-500'}`}>{data.status}</p>
                    </div>
                    <div className="p-3 bg-[var(--color-secondary)]/10 rounded-lg border border-[var(--color-foreground)]/5">
                        <p className="text-xs font-bold uppercase opacity-50 mb-1">Occupancy</p>
                        <div className="flex items-center gap-2">
                            <div className="flex-grow h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                    className="h-full rounded-full" 
                                    style={{ width: `${data.occupancy}%`, backgroundColor: getOccupancyColor(data.occupancy) }}
                                />
                            </div>
                            <span className="text-sm font-bold">{Math.round(data.occupancy)}%</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
                    <p className="text-xs font-bold uppercase opacity-50 tracking-wider">Upcoming Arrivals</p>
                    {arrivals && arrivals.length > 0 ? (
                        arrivals.map((arrival, idx) => (
                            <div key={idx} className="flex justify-between items-center p-3 hover:bg-[var(--color-secondary)]/10 rounded-lg transition-colors border border-transparent hover:border-[var(--color-foreground)]/10">
                                <div className="flex items-center gap-3">
                                    <span className="font-black text-lg bg-[var(--color-secondary)]/20 px-2 py-1 rounded">{arrival.bus.route}</span>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold opacity-70">To {arrival.bus.direction === 1 ? arrival.bus.lastStop : arrival.bus.firstStop}</span>
                                        <span className="text-[10px] opacity-50">{arrival.bus.status}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block text-xl font-black text-[var(--color-primary)]">{arrival.eta} <span className="text-xs">min</span></span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm opacity-60 italic py-2">No upcoming buses in the next 30 mins.</p>
                    )}
                </div>
            )}
        </div>
    );
};

// --- Main Component ---

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({ buses, busStops, routeDefinitions, timePerSegment, trafficFactor, busSearchResults }) => {
    const { design } = useDesign();
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<any>(null);
    const layersRef = useRef<{ buses: any, stops: any, routes: any, user: any }>({ buses: null, stops: null, routes: null, user: null });
    
    // State
    const [selectedEntity, setSelectedEntity] = useState<{ type: 'bus' | 'stop', data: any } | null>(null);
    const [selectedRoutes, setSelectedRoutes] = useState<Record<string, boolean>>(() => {
        const initialState: Record<string, boolean> = {};
        Object.keys(routeDefinitions).forEach(routeId => initialState[routeId] = true);
        return initialState;
    });
    const [showStops, setShowStops] = useState(true);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Derived State
    const routeColors = useMemo(() => {
        const colors: Record<string, string> = {};
        Object.keys(routeDefinitions).forEach(route => colors[route] = stringToColor(route));
        return colors;
    }, [routeDefinitions]);

    const stopArrivals = useMemo(() => {
        if (selectedEntity?.type !== 'stop') return [];
        const stopId = selectedEntity.data.id;
        return buses
            .map(bus => ({
                bus,
                eta: calculateRouteAwareEta(bus, stopId, routeDefinitions, timePerSegment, trafficFactor),
            }))
            .filter((item): item is { bus: Bus; eta: number } => item.eta !== null)
            .sort((a, b) => a.eta - b.eta);
    }, [selectedEntity, buses, routeDefinitions, timePerSegment, trafficFactor]);

    // Map Initialization
    useEffect(() => {
        let mapInstance: any;

        if (mapContainerRef.current && !mapRef.current) {
            mapInstance = L.map(mapContainerRef.current, {
                zoomControl: false, // We'll add custom or rely on touch/scroll
                attributionControl: false
            }).setView([19.0760, 72.8777], 12);

            // User requested Map Style change to Light Theme. 
            // Forced light theme tiles regardless of the app design style
            const tileUrl = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

            L.tileLayer(tileUrl, {
                maxZoom: 19,
                subdomains: 'abcd'
            }).addTo(mapInstance);

            mapRef.current = mapInstance;
            
            // Layer Groups
            layersRef.current.routes = L.layerGroup().addTo(mapInstance);
            layersRef.current.stops = L.layerGroup().addTo(mapInstance);
            layersRef.current.buses = L.layerGroup().addTo(mapInstance);
            layersRef.current.user = L.layerGroup().addTo(mapInstance);

            // Invalidate size to ensure full rendering
            setTimeout(() => mapInstance.invalidateSize(), 200);
        }

        // Cleanup on unmount to prevent "Map container is already initialized" error
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []); // Run only once on mount

    // Markers & Layers Logic
    useEffect(() => {
        if (!mapRef.current) return;

        // 1. Update Routes
        const routesLayer = layersRef.current.routes;
        routesLayer.clearLayers();
        Object.entries(routeDefinitions).forEach(([routeId, stopIds]) => {
            if (selectedRoutes[routeId]) {
                const latLngs = (stopIds as string[]).reduce<[number, number][]>((acc, id) => {
                    const stop = busStops.find(s => s.id === id);
                    if (stop) acc.push([stop.position.lat, stop.position.lng]);
                    return acc;
                }, []);
                
                if (latLngs.length > 1) {
                    L.polyline(latLngs, {
                        color: routeColors[routeId] || '#888',
                        weight: design === DesignStyle.NEUBRUTALISM ? 5 : 3,
                        opacity: design === DesignStyle.CYBERPUNK ? 0.8 : 0.6,
                        dashArray: design === DesignStyle.CYBERPUNK ? null : '10, 10',
                        lineCap: 'round'
                    }).addTo(routesLayer);
                }
            }
        });

        // 2. Update Stops
        const stopsLayer = layersRef.current.stops;
        stopsLayer.clearLayers();
        if (showStops) {
            busStops.forEach(stop => {
                const isSelected = selectedEntity?.type === 'stop' && selectedEntity.data.id === stop.id;
                
                // Custom Stop Icon based on Design
                const stopHtml = `
                    <div style="
                        width: ${isSelected ? 24 : 16}px;
                        height: ${isSelected ? 24 : 16}px;
                        background: ${isSelected ? 'var(--color-primary)' : 'var(--color-background)'};
                        border: 2px solid ${isSelected ? 'var(--color-foreground)' : 'var(--color-foreground)'};
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
                        transition: all 0.3s ease;
                    ">
                        ${isSelected ? '<div style="width: 8px; height: 8px; background: var(--color-text-on-primary); border-radius: 50%;"></div>' : ''}
                    </div>
                `;

                const icon = L.divIcon({
                    html: stopHtml,
                    className: 'custom-stop-marker',
                    iconSize: [24, 24],
                    iconAnchor: [12, 12]
                });

                const marker = L.marker([stop.position.lat, stop.position.lng], { icon })
                    .on('click', () => {
                        setSelectedEntity({ type: 'stop', data: stop });
                        // Optionally center map slightly offset to accommodate bottom sheet
                        mapRef.current.flyTo([stop.position.lat - 0.005, stop.position.lng], 14);
                    });
                
                marker.addTo(stopsLayer);
            });
        }

        // 3. Update Buses
        const busLayer = layersRef.current.buses;
        busLayer.clearLayers();
        buses.forEach(bus => {
            if (!selectedRoutes[bus.id]) return; // Filter hidden buses

            const isSelected = selectedEntity?.type === 'bus' && selectedEntity.data.id === bus.id;
            const color = routeColors[bus.id] || '#000';
            const occupancyColor = getOccupancyColor(bus.occupancy);

            // Dynamic HTML for Bus Marker
            const busHtml = `
                <div style="position: relative;">
                    <div style="
                        background-color: ${color};
                        color: white;
                        padding: 4px 8px;
                        border-radius: 8px;
                        font-weight: 900;
                        font-family: sans-serif;
                        font-size: 12px;
                        border: 2px solid ${isSelected ? 'white' : 'transparent'};
                        box-shadow: ${isSelected ? `0 0 15px ${color}` : '0 2px 5px rgba(0,0,0,0.3)'};
                        transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
                        transition: all 0.3s ease;
                        display: flex; align-items: center; gap: 4px;
                    ">
                        <span>${bus.route}</span>
                        <div style="width: 6px; height: 6px; border-radius: 50%; background-color: ${occupancyColor}; box-shadow: 0 0 4px ${occupancyColor}"></div>
                    </div>
                    ${isSelected ? `<div style="position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%); width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 6px solid ${color};"></div>` : ''}
                </div>
            `;

            const icon = L.divIcon({
                html: busHtml,
                className: 'custom-bus-marker',
                iconSize: [60, 30],
                iconAnchor: [30, 15]
            });

            const marker = L.marker([bus.position.lat, bus.position.lng], { icon })
                .on('click', () => {
                    setSelectedEntity({ type: 'bus', data: bus });
                    mapRef.current.flyTo([bus.position.lat - 0.005, bus.position.lng], 15);
                });
            
            marker.addTo(busLayer);
        });

    }, [buses, busStops, selectedRoutes, showStops, selectedEntity, design]); // Dependencies ensure redraw on change

    const handleCenterOnUser = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    mapRef.current.flyTo([latitude, longitude], 15);
                    
                    const userLayer = layersRef.current.user;
                    userLayer.clearLayers();
                    
                    const userHtml = `
                        <div style="
                            width: 20px; height: 20px; background: #3b82f6; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
                            animation: pulse 2s infinite;
                        "></div>
                        <style>@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); } 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); } }</style>
                    `;
                    
                    const icon = L.divIcon({ html: userHtml, className: '', iconSize: [20, 20], iconAnchor: [10, 10] });
                    L.marker([latitude, longitude], { icon }).addTo(userLayer);
                },
                () => alert("Location access denied.")
            );
        }
    };

    return (
        <div className="flex flex-col h-full bg-[var(--color-background)] relative overflow-hidden">
            {/* Map Container */}
            <div ref={mapContainerRef} className="flex-grow w-full h-full z-0" />

            {/* Overlays */}
            <div className="absolute top-4 left-4 z-[1000] pointer-events-none">
                <div className={`pointer-events-auto px-4 py-2 rounded-xl backdrop-blur-md shadow-lg flex items-center gap-2 ${design === DesignStyle.CYBERPUNK ? 'bg-black/80 border border-[var(--color-primary)] text-[var(--color-primary)]' : 'bg-white/80 border border-white/40'}`}>
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-black text-sm uppercase tracking-wider">Live View</span>
                </div>
            </div>

            {/* Controls HUD */}
            <MapControls 
                onToggleStops={() => setShowStops(!showStops)} 
                stopsVisible={showStops}
                onCenterUser={handleCenterOnUser}
                onToggleRoutes={() => setIsDrawerOpen(true)}
            />

            {/* Side Drawer for Route Filtering */}
            <RouteDrawer 
                isOpen={isDrawerOpen} 
                onClose={() => setIsDrawerOpen(false)}
                busSearchResults={busSearchResults}
                selectedRoutes={selectedRoutes}
                onRouteToggle={(id, val) => setSelectedRoutes(prev => ({...prev, [id]: val}))}
                routeColors={routeColors}
            />

            {/* Bottom Details Sheet */}
            <DetailSheet 
                selectedEntity={selectedEntity} 
                onClose={() => setSelectedEntity(null)} 
                arrivals={stopArrivals}
            />
        </div>
    );
};
