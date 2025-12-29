
import React, { useEffect, useState } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { Contact } from '../types';

interface SOSOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    contacts: Contact[];
}

const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;
const SirenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>;

export const SOSOverlay: React.FC<SOSOverlayProps> = ({ isOpen, onClose, contacts }) => {
    const [isFlashing, setIsFlashing] = useState(true);
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (isOpen) {
            // Vibrate pattern: SOS (... --- ...)
            if (navigator.vibrate) {
                navigator.vibrate([100,30,100,30,100,200,200,30,200,30,200,200,100,30,100,30,100]);
            }
            
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) clearInterval(timer);
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        } else {
            setCountdown(5);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCall = (number: string) => {
        window.location.href = `tel:${number}`;
    };

    return (
        <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 text-white transition-colors duration-200 ${isFlashing ? 'bg-red-600' : 'bg-black'}`}>
            <div className="text-center space-y-8 w-full max-w-sm">
                <div className="animate-pulse flex justify-center">
                    <SirenIcon />
                </div>
                
                <h1 className="text-5xl font-black uppercase tracking-tighter">SOS ACTIVE</h1>
                
                <div className="bg-white/10 p-4 rounded-xl border-2 border-white">
                    <p className="text-sm font-bold uppercase tracking-widest mb-1">Your Current Location</p>
                    <p className="font-mono text-xl">19.0760° N, 72.8777° E</p>
                    <p className="text-sm opacity-80 mt-1">Near Dadar Station (W)</p>
                </div>

                <div className="space-y-4 w-full">
                    <button 
                        onClick={() => handleCall('100')} 
                        className="w-full bg-white text-red-600 font-black text-2xl py-6 rounded-2xl shadow-xl flex items-center justify-center gap-4 active:scale-95 transition-transform"
                    >
                        <PhoneIcon /> CALL POLICE (100)
                    </button>
                    
                    {contacts.map(contact => (
                        <button 
                            key={contact.id}
                            onClick={() => handleCall(contact.phone)} 
                            className="w-full bg-black/40 border-2 border-white text-white font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-black/60"
                        >
                            <PhoneIcon /> Call {contact.name}
                        </button>
                    ))}
                    
                    {contacts.length === 0 && (
                        <p className="text-sm opacity-70 italic">Add emergency contacts in Profile for quick access.</p>
                    )}
                </div>

                <button 
                    onClick={onClose} 
                    className="mt-8 text-sm font-bold opacity-80 border-b-2 border-transparent hover:border-white transition-all pb-1"
                >
                    I AM SAFE (CANCEL)
                </button>
            </div>
        </div>
    );
};
