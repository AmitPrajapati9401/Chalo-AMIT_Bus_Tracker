
import React, { useState, useEffect, useRef } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { identifyBusStopFromImage } from '../services/geminiService';

interface ARViewProps {
    onBack: () => void;
}

// --- Icons ---
const CompassIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>;
const ScanIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 0C7.31 0 3.5 3.81 3.5 8.5c0 5.4 7.78 14.97 8.12 15.38.19.22.57.22.76 0 .34-.41 8.12-9.98 8.12-15.38C20.5 3.81 16.69 0 12 0zm0 11.5c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"></path><circle cx="7" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle></svg>;
const NavigationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"></polygon></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;
const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>;
const WalkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 4v7l-2 3"></path><path d="M8 21l-2-3 2-6"></path><path d="M16 21l2-3-2-5-3-3"></path><circle cx="13" cy="4" r="1"></circle></svg>;

// --- Types ---
type ARMode = 'wayfinding' | 'spotter' | 'timetable';

interface MarkerData {
    id: number;
    type: 'stop' | 'bus';
    name: string;
    baseDistance: number; // meters, initial distance
    x: number; // percentage (horizontal bearing)
    y: number; // percentage (vertical pitch)
    eta?: string;
    routes?: string[];
    category?: 'AC' | 'Express' | 'Ordinary';
}

// --- Mock Data ---
const allMarkers: MarkerData[] = [
    { id: 1, type: 'stop', name: 'Dadar Station', baseDistance: 150, x: 30, y: 40, routes: ['A-115', '27 LTD'] },
    { id: 2, type: 'stop', name: 'Plaza Cinema', baseDistance: 300, x: 70, y: 45, routes: ['83', 'C-51'] },
    { id: 3, type: 'bus', name: 'A-115', baseDistance: 50, x: 50, y: 60, eta: '2 min', category: 'AC' },
    { id: 4, type: 'bus', name: '27 LTD', baseDistance: 400, x: 20, y: 50, eta: '8 min', category: 'Ordinary' },
    { id: 5, type: 'bus', name: 'C-505', baseDistance: 800, x: 85, y: 55, eta: '12 min', category: 'Express' },
];

// --- Sub-components ---

const Radar: React.FC<{ markers: MarkerData[], userHeading: number, simulatedDistanceWalked: number }> = ({ markers, userHeading, simulatedDistanceWalked }) => {
    return (
        <div className="absolute top-16 right-4 w-24 h-24 rounded-full bg-black/60 border-2 border-green-500/50 backdrop-blur-md flex items-center justify-center overflow-hidden shadow-lg animate-in fade-in zoom-in">
            {/* Radar Sweep */}
            <div className="absolute inset-0 rounded-full border border-green-500/20"></div>
            <div className="absolute w-full h-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(34,197,94,0.2)_360deg)] animate-[spin_4s_linear_infinite]"></div>
            
            {/* User Dot */}
            <div className="w-2 h-2 bg-white rounded-full z-10 shadow-[0_0_5px_white]"></div>
            
            {/* Markers */}
            {markers.map(m => {
                // Simple projection: Map x% to angle, and distance to radius
                const angle = (m.x - 50) * 3.6; // -180 to 180 roughly
                const currentDist = Math.max(0, m.baseDistance - simulatedDistanceWalked);
                const radius = Math.min(40, currentDist / 20); // Scale distance to fit radar
                
                return (
                    <div 
                        key={m.id}
                        className={`absolute w-1.5 h-1.5 rounded-full ${m.type === 'bus' ? 'bg-yellow-400' : 'bg-red-500'}`}
                        style={{
                            transform: `rotate(${angle}deg) translateY(-${radius}px)`
                        }}
                    />
                )
            })}
        </div>
    );
};

const NavigationArrow: React.FC<{ rotation: number, design: DesignStyle, distance: number }> = ({ rotation, design, distance }) => {
    const arrowColor = design === DesignStyle.CYBERPUNK ? '#00ffcc' : design === DesignStyle.NEUBRUTALISM ? '#FFD600' : '#ffffff';
    
    return (
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none animate-bounce">
            <div 
                className="w-20 h-20 transition-transform duration-100 ease-out drop-shadow-lg"
                style={{ transform: `rotate(${rotation}deg)` }}
            >
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 10L90 90L50 70L10 90L50 10Z" fill={arrowColor} stroke="black" strokeWidth="2" strokeLinejoin="round"/>
                </svg>
            </div>
            <div className={`mt-2 px-3 py-1 rounded font-bold text-sm uppercase tracking-wider shadow-lg ${design === DesignStyle.CYBERPUNK ? 'bg-black text-[var(--color-primary)] border border-[var(--color-primary)]' : 'bg-black text-white'}`}>
                {Math.round(distance)}m to Target
            </div>
        </div>
    );
}

const ARMarker: React.FC<{ 
    marker: MarkerData; 
    mouseX: number; 
    mouseY: number;
    design: DesignStyle;
    mode: ARMode;
    simulatedDistanceWalked: number;
    onClick: () => void;
    isSelected: boolean;
}> = ({ marker, mouseX, mouseY, design, mode, simulatedDistanceWalked, onClick, isSelected }) => {
    const moveX = (mouseX - window.innerWidth / 2) * 0.03 * (marker.y / 50);
    const moveY = (mouseY - window.innerHeight / 2) * 0.03 * (marker.y / 50);
    const currentDist = Math.max(0, marker.baseDistance - simulatedDistanceWalked);
    const isSpotter = mode === 'spotter';
    
    const getStyles = () => {
        if (design === DesignStyle.CYBERPUNK) {
            return {
                content: `bg-black/90 border ${isSelected ? 'border-white shadow-[0_0_20px_white]' : isSpotter ? 'border-red-500 text-red-500' : 'border-[var(--color-primary)] text-[var(--color-primary)]'} shadow-[0_0_10px_currentColor] font-vt323 tracking-widest`,
            };
        }
        if (design === DesignStyle.NEUBRUTALISM) {
            return {
                content: `bg-${isSelected ? 'yellow-400' : isSpotter ? 'white' : '[var(--color-primary)]'} border-4 border-black shadow-[4px_4px_0px_black] text-black font-bold uppercase`,
            };
        }
        return {
            content: `bg-white/20 backdrop-blur-md border ${isSelected ? 'border-white bg-white/40' : 'border-white/40'} text-white shadow-lg font-bold`,
        };
    };

    const styles = getStyles();
    const scale = Math.max(0.6, 1 - (currentDist / 1000)); // Scale based on distance

    return (
        <div 
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group transition-all duration-100 ease-out z-10 ${isSelected ? 'z-50 scale-110' : ''}`}
            style={{ 
                left: `${marker.x}%`, 
                top: `${marker.y}%`,
                transform: `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px)) scale(${scale})`
            }}
            onClick={(e) => { e.stopPropagation(); onClick(); }}
        >
            <div className={`mb-1 text-[10px] font-black px-2 py-0.5 rounded shadow-sm ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)] text-black' : 'bg-black text-white'}`}>
                {Math.round(currentDist)}m
            </div>

            <div className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 ${styles.content}`}>
                {marker.type === 'stop' ? <MapPinIcon /> : <BusIcon />}
                <div className="flex flex-col items-start leading-none">
                    <span className="text-sm whitespace-nowrap">{marker.name}</span>
                    {isSpotter && marker.eta && <span className="text-[10px] opacity-80 mt-0.5 font-mono">ETA: {marker.eta}</span>}
                </div>
            </div>

            <div className={`h-12 w-0.5 mt-[-2px] ${design === DesignStyle.CYBERPUNK ? 'bg-current' : 'bg-white shadow-sm'}`}></div>
            <div className={`w-2 h-2 rounded-full ${design === DesignStyle.CYBERPUNK ? 'bg-current shadow-[0_0_5px_currentColor]' : 'bg-white shadow-sm'}`}></div>
        </div>
    );
};

const HolographicBoard: React.FC<{ design: DesignStyle, onClose: () => void, stopName: string }> = ({ design, onClose, stopName }) => {
    return (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 perspective-1000 z-50 animate-in fade-in zoom-in duration-500 pointer-events-auto">
            <div className={`relative p-4 rounded-xl border-2 overflow-hidden transform rotate-x-12 transition-all
                ${design === DesignStyle.CYBERPUNK 
                    ? 'bg-black/90 border-[var(--color-primary)] shadow-[0_0_30px_var(--color-primary)]' 
                    : 'bg-black/80 border-white/20 backdrop-blur-xl text-white shadow-2xl'}`
            }>
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,255,255,0.05)_50%)] bg-[length:100%_4px] pointer-events-none"></div>
                
                <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-2">
                    <h3 className={`text-xl font-black uppercase ${design === DesignStyle.CYBERPUNK ? 'text-[var(--color-primary)] font-vt323' : ''}`}>
                        {stopName}
                    </h3>
                    <button onClick={onClose} className="text-xs border px-2 py-1 rounded hover:bg-white/20">CLOSE</button>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <span className="font-black bg-yellow-500 text-black px-1 rounded text-xs">A-115</span>
                            <span className="text-sm opacity-80">WTC</span>
                        </div>
                        <span className="font-mono font-bold text-green-400 animate-pulse">2 min</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <span className="font-black bg-red-500 text-white px-1 rounded text-xs">27 LTD</span>
                            <span className="text-sm opacity-80">CSMT</span>
                        </div>
                        <span className="font-mono font-bold">8 min</span>
                    </div>
                </div>
                <div className="mt-4 text-[10px] uppercase tracking-widest opacity-50 text-center">
                    ● Live Data Fetched via "Snap & Know"
                </div>
            </div>
        </div>
    )
}

const MarkerDetailCard: React.FC<{ marker: MarkerData, onClose: () => void, onTrack: () => void, design: DesignStyle }> = ({ marker, onClose, onTrack, design }) => (
    <div className={`absolute bottom-24 left-4 right-4 p-4 rounded-2xl pointer-events-auto animate-slide-up z-50
        ${design === DesignStyle.NEUBRUTALISM 
            ? 'bg-white border-4 border-black shadow-[4px_4px_0px_black] text-black' 
            : 'bg-black/80 backdrop-blur-xl border border-white/20 text-white shadow-2xl'
        }`}
    >
        <div className="flex justify-between items-start mb-2">
            <div>
                <h3 className="text-xl font-black uppercase">{marker.name}</h3>
                <p className="text-sm opacity-70 font-medium">{marker.type === 'bus' ? 'Incoming Bus' : 'Bus Stop'}</p>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full">&times;</button>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-white/10 p-2 rounded-lg">
                <p className="text-[10px] uppercase tracking-wider opacity-60">Distance</p>
                <p className="font-mono font-bold">{marker.baseDistance}m</p>
            </div>
            {marker.eta && (
                <div className="bg-white/10 p-2 rounded-lg">
                    <p className="text-[10px] uppercase tracking-wider opacity-60">ETA</p>
                    <p className="font-mono font-bold text-green-400">{marker.eta}</p>
                </div>
            )}
            {marker.routes && (
                <div className="col-span-2 bg-white/10 p-2 rounded-lg">
                    <p className="text-[10px] uppercase tracking-wider opacity-60">Routes</p>
                    <div className="flex gap-2 mt-1">
                        {marker.routes.map(r => <span key={r} className="text-xs font-bold bg-black/30 px-2 py-0.5 rounded">{r}</span>)}
                    </div>
                </div>
            )}
        </div>
        
        <BrutalistButton onClick={onTrack} className="w-full !py-3">
            {marker.type === 'bus' ? 'Track Live' : 'Navigate Here'}
        </BrutalistButton>
    </div>
);

const WalkControls: React.FC<{ onWalk: (walking: boolean) => void, design: DesignStyle }> = ({ onWalk, design }) => (
    <button
        onMouseDown={() => onWalk(true)}
        onMouseUp={() => onWalk(false)}
        onTouchStart={() => onWalk(true)}
        onTouchEnd={() => onWalk(false)}
        className={`absolute bottom-32 right-4 w-16 h-16 rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform z-40 pointer-events-auto select-none
            ${design === DesignStyle.NEUBRUTALISM 
                ? 'bg-white border-4 border-black text-black shadow-[4px_4px_0px_black]' 
                : 'bg-white text-black'
            }`}
    >
        <WalkIcon />
    </button>
);

const CategoryFilter: React.FC<{ active: string | null, onSelect: (cat: string | null) => void }> = ({ active, onSelect }) => (
    <div className="absolute top-20 left-4 flex flex-col gap-2 pointer-events-auto animate-fade-in-up">
        {['AC', 'Express', 'Ordinary'].map(cat => (
            <button
                key={cat}
                onClick={() => onSelect(active === cat ? null : cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${active === cat ? 'bg-white text-black border-white' : 'bg-black/40 text-white border-white/30 hover:bg-black/60'}`}
            >
                {cat}
            </button>
        ))}
    </div>
);

export const ARView: React.FC<ARViewProps> = ({ onBack }) => {
    const { design } = useDesign();
    const [mode, setMode] = useState<ARMode>('wayfinding');
    const [isScanning, setIsScanning] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [identifiedStop, setIdentifiedStop] = useState<{ name: string, confidence: number } | null>(null);
    const [showTimetable, setShowTimetable] = useState(false);
    const [mouseX, setMouseX] = useState(window.innerWidth / 2);
    const [mouseY, setMouseY] = useState(window.innerHeight / 2);
    const [selectedMarkerId, setSelectedMarkerId] = useState<number | null>(null);
    const [simulatedDistanceWalked, setSimulatedDistanceWalked] = useState(0);
    const [isWalking, setIsWalking] = useState(false);
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
    
    // Manual Input State
    const [showManualInput, setShowManualInput] = useState(false);
    const [manualInputValue, setManualInputValue] = useState('');

    const fileInputRef = useRef<HTMLInputElement>(null);
    
    // Simulation Loop
    useEffect(() => {
        let interval: number;
        if (isWalking) {
            interval = window.setInterval(() => {
                setSimulatedDistanceWalked(prev => Math.min(prev + 2, 1000)); // Move 2m every 100ms (20m/s - fast run for demo)
            }, 100);
        }
        return () => clearInterval(interval);
    }, [isWalking]);

    // Derived state for Wayfinding Arrow Rotation (Simulated)
    const centerScreenX = window.innerWidth / 2;
    const arrowRotation = ((mouseX - centerScreenX) / centerScreenX) * -45; 

    const handleMouseMove = (e: React.MouseEvent) => {
        setMouseX(e.clientX);
        setMouseY(e.clientY);
    };

    const triggerCamera = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleImageCapture = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (event) => {
            const base64 = event.target?.result as string;
            setCapturedImage(base64);
            setIsScanning(true);
            setIdentifiedStop(null);

            // Mock AI Process
            setTimeout(async () => {
                const result = await identifyBusStopFromImage(base64, 19.0, 72.8); // Mock coordinates
                setIsScanning(false);
                setIdentifiedStop({ name: result.identifiedName, confidence: result.confidence });
                if (result.confidence > 0.6) setShowTimetable(true);
            }, 2000);
        };
        reader.readAsDataURL(file);
    };

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!manualInputValue.trim()) return;
        setIdentifiedStop({ name: manualInputValue, confidence: 1.0 });
        setShowTimetable(true);
        setShowManualInput(false);
        setManualInputValue('');
    };

    const handleRetake = () => {
        setCapturedImage(null);
        setIdentifiedStop(null);
        setShowTimetable(false);
    };

    const visibleMarkers = allMarkers.filter(m => {
        if (mode === 'wayfinding') return m.type === 'stop';
        if (mode === 'spotter') {
            if (m.type !== 'bus') return false;
            if (categoryFilter && m.category !== categoryFilter) return false;
            return true;
        }
        return false;
    });

    const selectedMarkerData = allMarkers.find(m => m.id === selectedMarkerId);
    const targetDistance = visibleMarkers[0] ? Math.max(0, visibleMarkers[0].baseDistance - simulatedDistanceWalked) : 0;

    const getModeButtonClass = (btnMode: ARMode) => {
        const isActive = mode === btnMode;
        const base = "px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wide transition-all duration-200 flex items-center gap-2";
        
        if (design === DesignStyle.CYBERPUNK) {
            return isActive 
                ? "bg-[var(--color-primary)] text-black shadow-[0_0_10px_var(--color-primary)]" 
                : "bg-black/60 text-[var(--color-primary)] border border-[var(--color-primary)]/30";
        }
        if (design === DesignStyle.NEUBRUTALISM) {
            return isActive
                ? "bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-2 border-black shadow-[2px_2px_0px_black]"
                : "bg-white text-black border-2 border-black";
        }
        return isActive
            ? "bg-white text-black shadow-md"
            : "bg-black/40 text-white backdrop-blur-md border border-white/10 hover:bg-black/60";
    };

    return (
        <div 
            className="fixed inset-0 z-[4000] bg-black overflow-hidden select-none font-sans"
            onMouseMove={handleMouseMove}
        >
            {/* 1. Camera Feed (Real Capture or Simulation) */}
            {capturedImage && mode === 'timetable' ? (
                <div 
                    className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${capturedImage})` }}
                >
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            ) : (
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-100 ease-out"
                    style={{ 
                        backgroundImage: "url('https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1920')",
                        transform: `scale(${1.1 + (simulatedDistanceWalked/2000)})` // Slight zoom effect on walk
                    }}
                >
                    {/* Grid overlay for visual depth */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[length:40px_40px] [perspective:1000px] [transform:rotateX(60deg)_translateY(200px)_scale(2)] opacity-30 pointer-events-none"></div>
                    <div className={`absolute inset-0 transition-colors duration-500 ${mode === 'timetable' ? 'bg-black/60' : 'bg-black/20'}`}></div>
                </div>
            )}

            {/* 2. AR World Layer (Markers) - Hide in Scanning Mode */}
            {!capturedImage && (
                <div className="absolute inset-0 pointer-events-none perspective-1000">
                    {visibleMarkers.map(m => (
                        <ARMarker 
                            key={m.id} 
                            marker={m} 
                            mouseX={mouseX} 
                            mouseY={mouseY} 
                            design={design}
                            mode={mode}
                            simulatedDistanceWalked={simulatedDistanceWalked}
                            onClick={() => setSelectedMarkerId(m.id)}
                            isSelected={selectedMarkerId === m.id}
                        />
                    ))}
                </div>
            )}

            {/* 3. HUD Layer */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                
                {/* Top Bar */}
                <div className="flex justify-between items-start pointer-events-auto">
                    <BrutalistButton onClick={onBack} className="!px-4 !py-2 !text-xs !rounded-full !border-none shadow-lg !bg-black/50 !text-white backdrop-blur-md">
                        &larr; Exit AR
                    </BrutalistButton>
                    
                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${design === DesignStyle.CYBERPUNK ? 'bg-black text-[var(--color-primary)] border-[var(--color-primary)]' : 'bg-red-600 text-white border-transparent animate-pulse'}`}>
                        Live Feed • GPS Active
                    </div>
                </div>

                {/* Radar */}
                {!capturedImage && <Radar markers={visibleMarkers} userHeading={0} simulatedDistanceWalked={simulatedDistanceWalked} />}
                
                {/* Spotter Filters */}
                {mode === 'spotter' && !capturedImage && <CategoryFilter active={categoryFilter} onSelect={setCategoryFilter} />}

                {/* Center Elements (Reticle / Hologram / Scanning Animation) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    
                    {/* Wayfinding Arrow */}
                    {mode === 'wayfinding' && !capturedImage && (
                        <NavigationArrow rotation={arrowRotation} design={design} distance={targetDistance} />
                    )}

                    {/* Scan UI */}
                    {mode === 'timetable' && !showTimetable && (
                        <div className="flex flex-col items-center gap-4 pointer-events-auto">
                            {showManualInput ? (
                                <form onSubmit={handleManualSubmit} className="bg-black/80 p-6 rounded-2xl border border-white/20 backdrop-blur-xl w-80 shadow-2xl animate-in fade-in zoom-in duration-200">
                                    <h3 className="text-[var(--color-primary)] font-black mb-4 uppercase tracking-widest text-sm font-vt323 text-center">Manual Search</h3>
                                    <input 
                                        type="text" 
                                        value={manualInputValue}
                                        onChange={(e) => setManualInputValue(e.target.value)}
                                        placeholder="Enter Stop Name..."
                                        className="w-full bg-white/5 border-2 border-white/20 rounded-lg p-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] mb-4 font-bold text-center uppercase"
                                        autoFocus
                                    />
                                    <div className="flex gap-3">
                                        <BrutalistButton type="button" onClick={() => setShowManualInput(false)} className="flex-1 !bg-transparent !border-white/30 !text-white !py-2 !text-xs">
                                            Cancel
                                        </BrutalistButton>
                                        <BrutalistButton type="submit" className="flex-1 !py-2 !text-xs">
                                            Search
                                        </BrutalistButton>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    {/* Scanner Frame */}
                                    <div className={`relative w-72 h-72 border-2 rounded-lg transition-all duration-300 ${isScanning ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'border-white/50'}`}>
                                        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-white -mt-1 -ml-1"></div>
                                        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-white -mt-1 -mr-1"></div>
                                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-white -mb-1 -ml-1"></div>
                                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-white -mb-1 -mr-1"></div>
                                        
                                        {isScanning && (
                                            <>
                                                <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--color-primary)] shadow-[0_0_20px_var(--color-primary)] animate-[scan_1.5s_infinite_linear]"></div>
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <p className="text-[var(--color-primary)] font-mono font-bold animate-pulse bg-black/70 px-2 rounded">ANALYZING VISUAL DATA...</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    
                                    {!isScanning && !capturedImage && (
                                        <div className="flex flex-col items-center gap-3 animate-fade-in-up">
                                            <p className="bg-black/50 text-white px-4 py-2 rounded-full text-xs font-bold backdrop-blur-md border border-white/20 text-center">
                                                Align Bus Stop Sign & Tap Camera
                                            </p>
                                            <button 
                                                onClick={() => setShowManualInput(true)}
                                                className="text-xs font-bold text-white/80 hover:text-[var(--color-primary)] underline decoration-dotted underline-offset-4 transition-colors bg-black/30 px-3 py-1 rounded-md backdrop-blur-sm"
                                            >
                                                or Type Stop Name Manually
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    )}

                    {/* Result Hologram */}
                    {showTimetable && identifiedStop && (
                        <HolographicBoard 
                            design={design} 
                            onClose={() => setShowTimetable(false)} 
                            stopName={identifiedStop.name} 
                        />
                    )}
                </div>

                {/* Bottom Controls */}
                <div className={`flex flex-col items-center gap-6 pointer-events-auto pb-4 transition-opacity duration-300 ${showManualInput ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                    
                    {/* Detail Card */}
                    {selectedMarkerId && selectedMarkerData && (
                        <MarkerDetailCard 
                            marker={selectedMarkerData} 
                            onClose={() => setSelectedMarkerId(null)} 
                            onTrack={() => alert("Navigation Started!")}
                            design={design}
                        />
                    )}

                    {/* Walk Button (Simulate Movement) */}
                    {(mode === 'wayfinding' || mode === 'spotter') && !capturedImage && (
                        <WalkControls onWalk={setIsWalking} design={design} />
                    )}

                    {/* Hidden Capture Input */}
                    <input 
                        type="file" 
                        accept="image/*" 
                        capture="environment" 
                        className="hidden" 
                        ref={fileInputRef} 
                        onChange={handleImageCapture} 
                    />

                    {/* Action Buttons for Camera Mode */}
                    {mode === 'timetable' && (
                        <div className="flex gap-4">
                            {capturedImage ? (
                                <BrutalistButton 
                                    onClick={handleRetake} 
                                    className="!rounded-full !px-6 !py-3 !bg-white !text-black shadow-lg"
                                >
                                    Retake
                                </BrutalistButton>
                            ) : (
                                <BrutalistButton 
                                    onClick={triggerCamera} 
                                    disabled={isScanning}
                                    className="!rounded-full !w-20 !h-20 !p-0 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.4)] border-4 border-white/50 bg-white/20 backdrop-blur-sm hover:scale-105 transition-transform"
                                >
                                    <CameraIcon />
                                </BrutalistButton>
                            )}
                        </div>
                    )}

                    {/* Mode Switcher */}
                    <div className="flex gap-2 bg-black/40 p-1.5 rounded-full backdrop-blur-lg border border-white/10 overflow-x-auto max-w-full">
                        <button onClick={() => { setMode('wayfinding'); setSelectedMarkerId(null); }} className={getModeButtonClass('wayfinding')}>
                            <NavigationIcon /> <span className="hidden sm:inline">Find</span>
                        </button>
                        <button onClick={() => { setMode('spotter'); setSelectedMarkerId(null); }} className={getModeButtonClass('spotter')}>
                            <BusIcon /> <span className="hidden sm:inline">Spotter</span>
                        </button>
                        <button onClick={() => { setMode('timetable'); setSelectedMarkerId(null); }} className={getModeButtonClass('timetable')}>
                            <ScanIcon /> <span className="hidden sm:inline">Snap & Know</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <style>{`
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
            `}</style>
        </div>
    );
};
