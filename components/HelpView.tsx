
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

// --- Icons ---
const ChevronDown = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>;
const InfoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const ChatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const ToolkitIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
const WalletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"/></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;
const GameIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4m-2-2v4m7-2h.01m2.99 0h.01"/></svg>;

interface HelpSectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
}

const HelpSection: React.FC<HelpSectionProps> = ({ title, icon, children, isOpen, onToggle }) => {
    const { design } = useDesign();

    const getHeaderClasses = () => {
        const base = "flex items-center justify-between p-4 cursor-pointer transition-colors select-none";
        switch (design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-b-2 border-[var(--color-foreground)] hover:bg-[var(--color-secondary)]/20`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black text-[var(--color-primary)] border-b border-[var(--color-primary)]/50 hover:bg-[var(--color-primary)]/10`;
            default: return `${base} bg-[var(--color-background)] border-b border-[var(--color-foreground)]/10 hover:bg-[var(--color-secondary)]/10`;
        }
    };

    return (
        <div className={`overflow-hidden transition-all duration-300 ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)] mb-4 shadow-[4px_4px_0px_var(--color-foreground)]' : 'mb-3 rounded-xl border border-[var(--color-foreground)]/10'}`}>
            <div className={getHeaderClasses()} onClick={onToggle}>
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-secondary)]/30 text-[var(--color-primary)]'}`}>
                        {icon}
                    </div>
                    <h3 className={`font-bold text-lg ${design === DesignStyle.CYBERPUNK ? 'font-vt323 tracking-widest' : ''}`}>{title}</h3>
                </div>
                <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown />
                </div>
            </div>
            {isOpen && (
                <div className={`p-4 ${design === DesignStyle.CYBERPUNK ? 'bg-black/80 text-[var(--color-foreground)]' : 'bg-[var(--color-background)]/50'}`}>
                    <div className="text-sm opacity-90 leading-relaxed space-y-2">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
};

export const HelpView: React.FC = () => {
    const { design } = useDesign();
    const [openSection, setOpenSection] = useState<string | null>('start');

    const toggleSection = (id: string) => {
        setOpenSection(openSection === id ? null : id);
    };

    const getTitleStyle = () => {
        if (design === DesignStyle.CYBERPUNK) return "text-[var(--color-primary)] font-vt323 tracking-tighter";
        return "text-[var(--color-foreground)]";
    }

    return (
        <div className="p-4 flex-grow flex flex-col overflow-y-auto custom-scrollbar">
            <div className="max-w-3xl mx-auto w-full">
                <div className="text-center mb-8">
                    <h1 className={`text-4xl font-black mb-2 uppercase ${getTitleStyle()}`}>User Manual</h1>
                    <p className="text-[var(--color-foreground)]/70">Mastering the future of Mumbai transit.</p>
                </div>

                {/* 1. Dashboard */}
                <HelpSection title="Dashboard & Smart Alerts" icon={<InfoIcon />} isOpen={openSection === 'start'} onToggle={() => toggleSection('start')}>
                    <p>Your <strong>Home HUD</strong> provides a snapshot of your transit life:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Wallet Slab:</strong> View holographic balance and active passes.</li>
                        <li><strong>SOS:</strong> Tap the emergency block to signal your GPS location to authorities.</li>
                        <li><strong>Bento Grid:</strong> Access Toolkit, Track, and Tickets in one tap.</li>
                    </ul>
                </HelpSection>

                {/* 2. Planning */}
                <HelpSection title="Journey Selection Deck" icon={<ToolkitIcon />} isOpen={openSection === 'plan'} onToggle={() => toggleSection('plan')}>
                    <p>The reimagined <strong>Journey Planner</strong> features an integrated card architecture:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Selection Deck:</strong> From, To, and Date are unified in one card with distinct trajectory nodes for clarity.</li>
                        <li><strong>Swap Trigger:</strong> Tap the floating circular arrows to reverse your trajectory.</li>
                        <li><strong>Recent History:</strong> Access your most frequent paths instantly from the 'Recent Routes' stack.</li>
                    </ul>
                </HelpSection>

                {/* 3. Feedback */}
                <HelpSection title="Feedback & Road Reporting" icon={<ChatIcon />} isOpen={openSection === 'feedback'} onToggle={() => toggleSection('feedback')}>
                    <p>Improve the city by reporting infrastructure issues:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Pothole Mode:</strong> Use the feedback form to report road issues. It automatically tags your GPS coordinates for municipal reporting.</li>
                        <li><strong>In-Trip Rating:</strong> Tap the 'Rate Your Trip' slab on the dashboard to earn points after any commute.</li>
                    </ul>
                </HelpSection>

                {/* 4. Games */}
                <HelpSection title="Arcade & Rewards" icon={<GameIcon />} isOpen={openSection === 'games'} onToggle={() => toggleSection('games')}>
                    <p>Turn your commute into a playground:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Mini-Games:</strong> Play 'Stop the Bus' or 'Trivia' to earn Chalo Points.</li>
                        <li><strong>Marketplace:</strong> Exchange points for free cutting chai, bus passes, or exclusive UI themes.</li>
                    </ul>
                </HelpSection>

                {/* 5. Utilities */}
                <HelpSection title="Urban Hardware Suite" icon={<ToolkitIcon />} isOpen={openSection === 'toolkit'} onToggle={() => toggleSection('toolkit')}>
                    <p>Practical tools for the modern traveler:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Transit Board:</strong> An LED signaling tool for communicating with drivers (e.g., 'STOP AT NEXT'). Features a high-visibility 'Projector Mode'.</li>
                        <li><strong>Meter Down:</strong> A real-time Auto and Taxi fare calculator with night surcharge logic.</li>
                        <li><strong>Vibration Meter:</strong> Measure the road quality and bus suspension performance during your ride.</li>
                    </ul>
                </HelpSection>

                {/* 6. AR Features */}
                <HelpSection title="AR & Snap & Know" icon={<CameraIcon />} isOpen={openSection === 'ar'} onToggle={() => toggleSection('ar')}>
                    <p>Interact with the physical city through your lens:</p>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                        <li><strong>Snap & Know:</strong> Point your camera at a bus pole; Gemini AI identifies the stop and renders a holographic arrival board.</li>
                        <li><strong>Wayfinding:</strong> Follow 3D arrows through your screen to find the nearest boarding point.</li>
                    </ul>
                </HelpSection>

                <div className="mt-12 text-center pb-24 opacity-40">
                    <p className="text-xs uppercase tracking-[0.4em] font-black">
                        Transit Labs Mumbai • Version 1.6.0 Stable
                    </p>
                </div>
            </div>
        </div>
    );
};
