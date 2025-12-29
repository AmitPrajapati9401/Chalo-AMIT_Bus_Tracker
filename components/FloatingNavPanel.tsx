


import React, { useState } from 'react';
import { View, DesignStyle } from '../types';
import { useTheme, predefinedThemes, Theme } from '../contexts/ThemeContext';
import { useDesign, predefinedDesigns } from '../contexts/DesignContext';
import { useViewTransition } from '../contexts/AnimationContext';

// --- SVG Icons ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const TrackIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const CompareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const StopsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 20h-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2Z"></path><path d="M9 4V2"></path><path d="M15 4V2"></path><path d="m9 20-3-3"></path><path d="m15 20 3-3"></path><path d="M12 12V6"></path></svg>;
const PlanIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.2 16.2l3.8-3.8c.4-.4.4-1 0-1.4l-4-4c-.4-.4-1-.4-1.4 0l-3.8 3.8c.4.4.4 1 0 1.4l4 4c.4.4 1 .4 1.4 0l3.8-3.8c.4-.4.4-1 0-1.4l-4-4c-.4-.4-1-.4-1.4 0z" /><path d="M6.8 7.8L3 11.6c-.4.4-.4 1 0 1.4l4 4c.4.4 1 .4 1.4 0l3.8-3.8c.4-.4.4-1 0-1.4l-4-4c-.4-.4-1-.4-1.4 0z" /></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3-3H5a3 3 0 0 1-3-3V9Z"></path><path d="M8 6V4a2 2 0 1 1 4 0v2"></path><path d="M16 6V4a2 2 0 1 0-4 0v2"></path><path d="M6 14h.01"></path><path d="M10 14h.01"></path><path d="M14 14h.01"></path></svg>;
const AlertsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const HistoryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5h5"></path><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path></svg>;
const LostPropertyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const FeedbackIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const ContactUsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const DesignSectionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
const FavouritesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const TimetableIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><line x1="8" y1="14" x2="16" y2="14"></line></svg>;
const RewardsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8h-4z"></path><path d="M22 8a2 2 0 0 0-2-2H8"></path><path d="M12 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"></path><path d="M7 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"></path></svg>;
const WalletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"></path></svg>;
const PermissionsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const GamesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 8.5L20 12l-3.5 3.5M7.5 15.5L4 12l3.5-3.5"/><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/></svg>;
const ARIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L6 22l6-6 6 6-6-20z" /><path d="M6 22L2 20l4-4" /><path d="M18 22l4-2-4-4" /></svg>;
const ToursIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5L12 22l3.5-7.5L22 12l-7.5-3.5L12 2 8.5 8.5 2 12l6.5 2.5z"/></svg>;
const GalleryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>;
const CarbonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12h8m-4-4v8"/></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const NotificationsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const AccessibilityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 18a6 6 0 1 0 0-12"></path></svg>;
const LingoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><text x="8" y="14" fontSize="8" fill="currentColor" fontWeight="bold">A?</text></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h16M4 12h16m-7 6h7"/></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const HelpIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const ChatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const CalculatorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>;
const ToolsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>;
const DatabaseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>;

// Section Icons
const MainSectionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const CommunitySectionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const UtilitiesSectionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>;
const SettingsSectionIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l-.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;


interface FloatingNavPanelProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

interface NavOptionCardProps {
    icon: React.ReactNode;
    label: string;
    description?: string;
    onClick: (e: React.MouseEvent) => void;
    isActive?: boolean;
}

const NavOptionCard: React.FC<NavOptionCardProps> = ({ icon, label, description, onClick, isActive }) => {
    const { design } = useDesign();

    const getCardClasses = () => {
        const base = "w-full flex items-center gap-3 p-2 mb-2 text-left transition-all duration-200 group";
        
        switch (design) {
            case DesignStyle.FLAT:
                return `${base} rounded-lg ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-background)] hover:bg-[var(--color-background)]/80 text-[var(--color-foreground)]'}`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} rounded-xl border ${isActive ? 'bg-white/20 border-white/30 text-white' : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'}`;
            case DesignStyle.MATERIAL3:
                return `${base} rounded-xl border border-[var(--color-foreground)]/10 ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'hover:bg-[var(--color-secondary)]/30 text-[var(--color-foreground)]'}`;
            case DesignStyle.GHIBLI:
                return `${base} rounded-lg border ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-[var(--color-primary)]' : 'bg-[var(--color-background)] border-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/20 text-[var(--color-foreground)]'}`;
            case DesignStyle.CYBERPUNK:
                return `${base} border ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]' : 'bg-black/50 border-[var(--color-primary)]/50 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/20'}`;
            default: // NEUBRUTALISM
                return `${base} rounded-lg border-2 border-[var(--color-foreground)] shadow-sm ${isActive ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] scale-[1.01]' : 'bg-[var(--color-background)] text-[var(--color-foreground)] hover:bg-[var(--color-background)]/80'}`;
        }
    }

    return (
        <button onClick={onClick} className={getCardClasses()}>
            <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 transition-colors shadow-sm border border-black/5 ${isActive ? 'bg-white/20 text-white' : 'bg-[var(--color-secondary)]/40 text-[var(--color-primary)]'}`}>
                <div className="scale-90">{icon}</div>
            </div>
            <div className="flex-grow min-w-0">
                <h4 className="font-bold text-xs truncate leading-tight">{label}</h4>
                {description && <p className={`text-[10px] truncate font-medium ${isActive ? 'opacity-80' : 'opacity-50'}`}>{description}</p>}
            </div>
            <div className={`opacity-50 group-hover:translate-x-1 transition-transform ${isActive ? 'text-white' : ''}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </div>
        </button>
    );
}

interface NavSectionCardProps {
    title: string;
    icon: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
    itemCount: number;
}

const NavSectionCard: React.FC<NavSectionCardProps> = ({ title, icon, isOpen, onToggle, children, itemCount }) => {
    const { design } = useDesign();

    const getContainerClasses = () => {
        const base = "mb-3 overflow-hidden transition-all duration-200 ease-out";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)]/20 rounded-lg`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/30 rounded-2xl border border-[var(--color-foreground)]/10`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-xl shadow-sm`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/80 border border-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)]`;
            default: return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)] rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,0.1)]`;
        }
    }

    const getHeaderClasses = () => {
        const base = "cursor-pointer px-3 py-2 flex items-center justify-between transition-colors duration-200 min-h-[3rem]";
        if (isOpen) {
            switch(design) {
                case DesignStyle.CYBERPUNK: return `${base} bg-[var(--color-primary)]/20`;
                default: return `${base} bg-[var(--color-secondary)]/20`;
            }
        }
        return `${base} hover:bg-[var(--color-secondary)]/10`;
    }

    const getPillClasses = () => {
        const base = "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mt-0.5 w-fit";
        
        if (isOpen) {
             return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)]`;
        }
        
        switch(design) {
            case DesignStyle.CYBERPUNK: return `${base} bg-[var(--color-secondary)] text-[var(--color-primary)] border border-[var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/20 text-white backdrop-blur-sm`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-[var(--color-foreground)]/20`;
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-[var(--color-foreground)]`;
            default: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)]`;
        }
    }

    return (
        <div className={getContainerClasses()}>
            <div onClick={onToggle} className={getHeaderClasses()}>
                <div className="flex items-center gap-3">
                    <div className="text-[var(--color-primary)] opacity-90">
                        <div className={`p-1 rounded-full ${design === DesignStyle.CYBERPUNK ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]' : 'bg-[var(--color-secondary)]/30'}`}>{icon}</div>
                    </div>
                    <div className="flex flex-col items-start">
                        <h3 className={`text-base uppercase tracking-wide text-[var(--color-foreground)] leading-none ${design === DesignStyle.NEUBRUTALISM ? 'font-black' : 'font-bold'}`}>
                            {title}
                        </h3>
                        <span className={getPillClasses()}>
                            {itemCount} Options
                        </span>
                    </div>
                </div>

                <div className={`text-[var(--color-foreground)] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
            </div>

            <div className={`grid transition-all duration-200 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-[var(--color-foreground)]/10' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden px-2 py-2">
                    {children}
                </div>
            </div>
        </div>
    )
}

export const FloatingNavPanel: React.FC<FloatingNavPanelProps> = ({ activeView, setActiveView }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedSection, setExpandedSection] = useState<string | null>('Main');
    const { theme, setTheme } = useTheme();
    const { design, setDesignProfileById } = useDesign();
    const { startViewTransition } = useViewTransition();
    const [isHighContrast, setIsHighContrast] = useState(false);
    const [isDataSaver, setIsDataSaver] = useState(false);
    
    const highContrastTheme = predefinedThemes.find(t => t.name === 'High Contrast');

    const togglePanel = () => setIsOpen(!isOpen);
    
    const toggleSection = (section: string) => {
        setExpandedSection(prev => prev === section ? null : section);
    }

    const handleNavClick = (view: View, event: React.MouseEvent) => {
        startViewTransition(() => {
            setActiveView(view);
        }, event);
        setIsOpen(false);
    };
    
    const handleSetDesign = (d: DesignStyle, event: React.MouseEvent) => {
        startViewTransition(() => {
            setDesignProfileById(d);
        }, event);
    };
    
    const handleSetTheme = (t: Theme, event: React.MouseEvent) => {
        startViewTransition(() => {
            setTheme(t);
            setIsHighContrast(t.name === 'High Contrast');
        }, event);
    };
    
    const toggleHighContrast = (event: React.MouseEvent) => {
        if(isHighContrast) {
            handleSetTheme(predefinedThemes[0], event); // Revert to default
        } else if (highContrastTheme) {
            handleSetTheme(highContrastTheme, event);
        }
    }

    const toggleDataSaver = () => {
        setIsDataSaver(!isDataSaver);
    }

    const mainItems = [
        { view: View.HOME, label: 'For You', icon: <HomeIcon />, desc: 'Dashboard' },
        { view: View.PLAN, label: 'Plan Journey', icon: <PlanIcon />, desc: 'Routes & Maps' },
        { view: View.TRACK, label: 'Live Map', icon: <TrackIcon />, desc: 'Real-time Tracking' },
        { view: View.BOOKING, label: 'Book Ticket', icon: <BookIcon />, desc: 'Purchase tickets' },
        { view: View.COMPARE, label: 'Compare Buses', icon: <CompareIcon />, desc: 'Find best option' },
        { view: View.WALLET, label: 'Wallet', icon: <WalletIcon />, desc: 'Passes & Balance' },
        { view: View.HISTORY, label: 'Trip History', icon: <HistoryIcon />, desc: 'Past journeys' },
    ];
    
    const communityItems = [
        { view: View.CHAT, label: 'Transit Chat', icon: <ChatIcon />, desc: 'Live Community Chat' },
        { view: View.GAMES, label: 'Games Hub', icon: <GamesIcon />, desc: 'Play & Earn' },
        { view: View.REWARDS, label: 'Rewards', icon: <RewardsIcon />, desc: 'Redeem points' },
        { view: View.TOURS, label: 'Community Tours', icon: <ToursIcon />, desc: 'User guides' },
        { view: View.GALLERY, label: 'Community Gallery', icon: <GalleryIcon />, desc: 'Photos' },
        { view: View.CARBON_FOOTPRINT, label: 'Green Impact', icon: <CarbonIcon />, desc: 'CO2 Saved' },
        { view: View.LINGO, label: 'Local Lingo', icon: <LingoIcon />, desc: 'Learn Marathi' },
    ];

    const utilitiesItems = [
        { view: View.COMMUTER_TOOLS, label: 'Commuter Toolkit', icon: <ToolsIcon />, desc: 'Whistle, Speed, AQI' },
        { view: View.STOPS, label: 'Bus Stops', icon: <StopsIcon />, desc: 'Find nearby stops' },
        { view: View.TIMETABLE, label: 'Timetables', icon: <TimetableIcon />, desc: 'Schedules' },
        { view: View.FARE_CALCULATOR, label: 'Meter Down', icon: <CalculatorIcon />, desc: 'Auto/Taxi Fare' },
        { view: View.ALERTS, label: 'Service Alerts', icon: <AlertsIcon />, desc: 'Traffic updates' },
        { view: View.AR, label: 'AR Features', icon: <ARIcon />, desc: 'Camera view' },
        { view: View.LOST_PROPERTY, label: 'Lost Property', icon: <LostPropertyIcon />, desc: 'Report lost items' },
        { view: View.FEEDBACK, label: 'Feedback', icon: <FeedbackIcon />, desc: 'Rate us' },
        { view: View.CONTACT_US, label: 'Contact Us', icon: <ContactUsIcon />, desc: 'Support' },
    ];

    const settingsItems = [
        { view: View.PROFILE, label: 'Profile', icon: <ProfileIcon />, desc: 'Account details' },
        { view: View.FAVOURITES, label: 'Favourites', icon: <FavouritesIcon />, desc: 'Saved routes' },
        { view: View.PERMISSIONS, label: 'Permissions', icon: <PermissionsIcon />, desc: 'App access' },
        { view: View.NOTIFICATIONS, label: 'Notifications', icon: <NotificationsIcon />, desc: 'Manage alerts' },
        { view: View.HELP, label: 'Help & Guide', icon: <HelpIcon />, desc: 'User Manual' },
    ];

    const getToggleButtonClasses = () => {
        const base = "relative w-14 h-14 flex items-center justify-center rounded-full transition-all duration-300";
        switch(design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-md`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-lg`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/20 border border-white/30 text-white backdrop-blur-sm`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border border-white/50 shadow-lg`;
            default: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-2 border-[var(--color-foreground)] shadow-[3px_3px_0px_var(--color-foreground)]`;
        }
    }
    
    const overlayClasses = `
        fixed inset-0 bg-black/60 backdrop-blur-sm z-[2999] transition-opacity duration-300
        ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
    `;

    const panelRadiusClass = design === DesignStyle.MATERIAL3 ? 'rounded-[1.5rem]' : 'rounded-2xl';

    const panelClasses = `
        fixed top-24 right-6 h-auto w-80 max-h-[calc(100vh-8rem)]
        bg-[var(--color-background)] text-[var(--color-foreground)]
        shadow-2xl z-[3000]
        flex flex-col
        ${panelRadiusClass} p-3
        border-2 border-[var(--color-foreground)]/10
        transform-origin-top-right transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)
        ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 -translate-y-10 pointer-events-none'}
    `;
    
    return (
        <>
            <div className="fixed top-6 right-6 z-[3000]">
                <button onClick={togglePanel} className={getToggleButtonClasses()} aria-label={isOpen ? "Close Navigation" : "Open Navigation"}>
                     <div className={`transition-transform duration-300 absolute ${isOpen ? 'rotate-180 scale-0' : 'rotate-0 scale-100'}`}>
                        <MenuIcon />
                    </div>
                    <div className={`transition-transform duration-300 absolute ${isOpen ? 'rotate-0 scale-100' : '-rotate-180 scale-0'}`}>
                        <CloseIcon />
                    </div>
                </button>
            </div>

            <div className={overlayClasses} onClick={togglePanel} />

            <nav className={panelClasses}>
                <div className="flex-grow overflow-y-auto custom-scrollbar pr-1 pb-1">
                    
                    {/* Section 1: Main */}
                    <NavSectionCard title="Main" icon={<MainSectionIcon />} isOpen={expandedSection === 'Main'} onToggle={() => toggleSection('Main')} itemCount={mainItems.length}>
                        {mainItems.map(item => (
                            <NavOptionCard key={item.view} icon={item.icon} label={item.label} description={item.desc} onClick={(e) => handleNavClick(item.view, e)} isActive={activeView === item.view} />
                        ))}
                    </NavSectionCard>

                    {/* Section 2: Community & Games */}
                    <NavSectionCard title="Community" icon={<CommunitySectionIcon />} isOpen={expandedSection === 'Community'} onToggle={() => toggleSection('Community')} itemCount={communityItems.length}>
                        {communityItems.map(item => (
                            <NavOptionCard key={item.view} icon={item.icon} label={item.label} description={item.desc} onClick={(e) => handleNavClick(item.view, e)} isActive={activeView === item.view} />
                        ))}
                    </NavSectionCard>

                    {/* Section 3: Utilities & Help */}
                    <NavSectionCard title="Utilities" icon={<UtilitiesSectionIcon />} isOpen={expandedSection === 'Utilities'} onToggle={() => toggleSection('Utilities')} itemCount={utilitiesItems.length}>
                        {utilitiesItems.map(item => (
                            <NavOptionCard key={item.view} icon={item.icon} label={item.label} description={item.desc} onClick={(e) => handleNavClick(item.view, e)} isActive={activeView === item.view} />
                        ))}
                    </NavSectionCard>

                    {/* Section 4: Settings */}
                    <NavSectionCard title="Settings" icon={<SettingsSectionIcon />} isOpen={expandedSection === 'Settings'} onToggle={() => toggleSection('Settings')} itemCount={settingsItems.length + 2}>
                        {settingsItems.map(item => (
                            <NavOptionCard key={item.view} icon={item.icon} label={item.label} description={item.desc} onClick={(e) => handleNavClick(item.view, e)} isActive={activeView === item.view} />
                        ))}
                        <NavOptionCard icon={<AccessibilityIcon/>} label="High Contrast" description={isHighContrast ? "Enabled" : "Disabled"} onClick={toggleHighContrast} isActive={isHighContrast} />
                        <NavOptionCard icon={<DatabaseIcon/>} label="Data Saver" description={isDataSaver ? "Active" : "Off"} onClick={toggleDataSaver} isActive={isDataSaver} />
                    </NavSectionCard>

                    {/* Section 5: Design */}
                    <NavSectionCard title="Design" icon={<DesignSectionIcon />} isOpen={expandedSection === 'Design'} onToggle={() => toggleSection('Design')} itemCount={predefinedDesigns.length}>
                        {predefinedDesigns.map(d => (
                            <NavOptionCard
                                key={d}
                                icon={<DesignSectionIcon />}
                                label={d}
                                description={design === d ? 'Active' : 'Apply this style'}
                                onClick={(e) => handleSetDesign(d, e)}
                                isActive={design === d}
                            />
                        ))}
                    </NavSectionCard>

                </div>
            </nav>
        </>
    );
};