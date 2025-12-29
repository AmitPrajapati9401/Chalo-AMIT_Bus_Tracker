
import React, { useState, useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface NapGuardOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    destinationName?: string;
    eta?: number; // minutes
}

export const NapGuardOverlay: React.FC<NapGuardOverlayProps> = ({ isOpen, onClose, destinationName = "Destination", eta = 15 }) => {
    const { design } = useDesign();
    const [distanceRemaining, setDistanceRemaining] = useState(3.5); // Mock km
    const [isAlarming, setIsAlarming] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Mock simulation of travel
    useEffect(() => {
        if (!isOpen) return;

        const timer = setInterval(() => {
            setCurrentTime(new Date());
            setDistanceRemaining(prev => {
                const newDist = Math.max(0, prev - 0.1);
                if (newDist <= 0.5 && !isAlarming) { // Trigger at 500m
                    triggerAlarm();
                }
                return newDist;
            });
        }, 1000); // Fast simulation for demo

        return () => clearInterval(timer);
    }, [isOpen, isAlarming]);

    const triggerAlarm = () => {
        setIsAlarming(true);
        if (navigator.vibrate) {
            navigator.vibrate([500, 200, 500, 200, 1000]);
        }
    };

    const handleDismiss = () => {
        setIsAlarming(false);
        onClose();
    };

    if (!isOpen) return null;

    const getOverlayClasses = () => {
        if (isAlarming) return "bg-red-600 animate-pulse";
        return "bg-black";
    };

    const getTextColor = () => {
        if (isAlarming) return "text-white";
        if (design === DesignStyle.CYBERPUNK) return "text-[var(--color-primary)]";
        return "text-white";
    };

    return (
        <div className={`fixed inset-0 z-[6000] flex flex-col items-center justify-between p-8 transition-colors duration-300 ${getOverlayClasses()}`}>
            
            {/* Top Bar */}
            <div className="w-full flex justify-between items-start opacity-50">
                <div className={`text-sm font-mono ${getTextColor()}`}>
                    NAP GUARD ACTIVE
                </div>
                <div className={`text-sm font-mono ${getTextColor()}`}>
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>

            {/* Central Info */}
            <div className="text-center space-y-6">
                {isAlarming ? (
                    <div className="animate-bounce">
                        <h1 className="text-6xl font-black text-white mb-4">WAKE UP!</h1>
                        <p className="text-2xl text-white font-bold">Arriving at {destinationName}</p>
                    </div>
                ) : (
                    <>
                        <div className={`w-40 h-40 mx-auto rounded-full border-4 flex items-center justify-center relative ${design === DesignStyle.CYBERPUNK ? 'border-[var(--color-primary)]' : 'border-white/20'}`}>
                            <div className={`absolute inset-0 rounded-full opacity-20 animate-ping ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)]' : 'bg-white'}`}></div>
                            <div className="text-center">
                                <span className={`text-5xl font-black ${getTextColor()}`}>{distanceRemaining.toFixed(1)}</span>
                                <span className={`block text-sm font-bold uppercase tracking-widest ${getTextColor()}`}>KM</span>
                            </div>
                        </div>
                        <div>
                            <h2 className={`text-2xl font-bold mb-1 ${getTextColor()}`}>{destinationName}</h2>
                            <p className={`text-sm opacity-60 ${getTextColor()}`}>~{Math.ceil(distanceRemaining * 3)} mins remaining</p>
                        </div>
                        <p className={`text-xs opacity-40 max-w-xs mx-auto ${getTextColor()}`}>
                            Screen dimmed to save battery. Alarm will sound when 500m away.
                        </p>
                    </>
                )}
            </div>

            {/* Slider/Button to cancel */}
            <div className="w-full max-w-xs">
                {isAlarming ? (
                    <button 
                        onClick={handleDismiss}
                        className="w-full py-4 bg-white text-red-600 font-black text-xl uppercase tracking-widest rounded-full shadow-xl"
                    >
                        I'm Awake!
                    </button>
                ) : (
                    <button 
                        onClick={onClose}
                        className={`w-full py-4 border-2 font-bold text-sm uppercase tracking-widest rounded-full transition-all ${design === DesignStyle.CYBERPUNK ? 'border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black' : 'border-white/30 text-white hover:bg-white/10'}`}
                    >
                        Slide to Cancel
                    </button>
                )}
            </div>
        </div>
    );
};
