
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

// --- Icons ---
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>;
const ClockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const GameIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="2"></rect></svg>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const SmartphoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>;

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => {
    const { design } = useDesign();
    const base = "w-12 h-6 flex items-center p-1 transition-all duration-300 cursor-pointer rounded-full";
    const knob = "w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300";
    
    // Simplified toggle for this view, matching the theme implicitly via context in parent if needed, 
    // but standardizing here for the card layout
    const activeClass = checked ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-foreground)]/20';
    const translate = checked ? 'translate-x-6' : 'translate-x-0';

    return (
        <div onClick={(e) => { e.stopPropagation(); onChange(); }} className={`${base} ${activeClass}`}>
            <div className={`${knob} ${translate}`} />
        </div>
    );
};

const NotificationCard: React.FC<{
    title: string;
    description: string;
    icon: React.ReactNode;
    enabled: boolean;
    onToggle: () => void;
    variant?: 'default' | 'critical' | 'fun';
    className?: string;
    extraContent?: React.ReactNode;
}> = ({ title, description, icon, enabled, onToggle, variant = 'default', className = '', extraContent }) => {
    const { design } = useDesign();

    const getCardStyle = () => {
        const base = "relative p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1";
        
        // Critical alerts get special treatment
        if (variant === 'critical') {
            switch(design) {
                case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-4 border-red-500 shadow-[4px_4px_0px_red]`;
                default: return `${base} bg-red-500/5 border border-red-500/30 rounded-2xl`;
            }
        }

        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/60 border border-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/20 rounded-3xl`;
            default: return `${base} bg-[var(--color-background)] border border-[var(--color-foreground)]/10 rounded-xl shadow-sm`;
        }
    };

    return (
        <div className={`${getCardStyle()} ${className}`} onClick={onToggle}>
            <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-lg ${enabled ? 'text-[var(--color-primary)]' : 'text-[var(--color-foreground)]/40'} ${variant === 'critical' ? 'text-red-500' : ''}`}>
                    {icon}
                </div>
                <ToggleSwitch checked={enabled} onChange={onToggle} />
            </div>
            <div>
                <h3 className={`font-bold text-lg leading-tight mb-1 ${enabled ? 'text-[var(--color-foreground)]' : 'text-[var(--color-foreground)]/50'}`}>{title}</h3>
                <p className={`text-xs font-medium ${enabled ? 'text-[var(--color-foreground)]/70' : 'text-[var(--color-foreground)]/40'}`}>{description}</p>
                {enabled && extraContent && <div className="mt-3" onClick={e => e.stopPropagation()}>{extraContent}</div>}
            </div>
        </div>
    );
};

const QuietModeHeader: React.FC<{ enabled: boolean; onToggle: () => void }> = ({ enabled, onToggle }) => {
    const { design } = useDesign();
    
    const getHeaderClasses = () => {
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `bg-[var(--color-foreground)] text-[var(--color-background)]`;
            case DesignStyle.CYBERPUNK: return `bg-black border border-[var(--color-primary)] text-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)]`;
            default: return `bg-[var(--color-foreground)] text-[var(--color-background)]`;
        }
    }

    return (
        <div className={`p-6 rounded-2xl flex items-center justify-between mb-8 shadow-lg transition-colors ${enabled ? getHeaderClasses() : 'bg-[var(--color-secondary)] text-[var(--color-foreground)]'}`}>
            <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                    <MoonIcon />
                </div>
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-wide font-vt323">Quiet Mode</h2>
                    <p className="text-sm opacity-80">{enabled ? "Notifications are paused." : "You are receiving updates."}</p>
                </div>
            </div>
            <button 
                onClick={onToggle}
                className={`px-6 py-2 rounded-full font-bold text-sm uppercase tracking-wider transition-transform active:scale-95 ${enabled ? 'bg-[var(--color-background)] text-[var(--color-foreground)]' : 'bg-[var(--color-foreground)] text-[var(--color-background)]'}`}
            >
                {enabled ? "Turn Off" : "Enable"}
            </button>
        </div>
    );
};

export const NotificationSettingsView: React.FC = () => {
    const [quietMode, setQuietMode] = useState(false);
    const [settings, setSettings] = useState({
        serviceAlerts: true,
        journeyReminders: true,
        gamification: true,
        community: false,
        promotions: true,
        emailDigest: false,
        haptics: true,
        quietHours: false,
    });
    
    const [quietTimeStart, setQuietTimeStart] = useState("22:00");
    const [quietTimeEnd, setQuietTimeEnd] = useState("07:00");

    const toggleSetting = (key: keyof typeof settings) => {
        if (quietMode && key !== 'haptics' && key !== 'quietHours') return; 
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="flex-grow overflow-y-auto p-4 md:p-6 bg-[var(--color-background)]">
            <div className="max-w-5xl mx-auto">
                
                <QuietModeHeader enabled={quietMode} onToggle={() => setQuietMode(!quietMode)} />

                <div className={`transition-opacity duration-300 ${quietMode ? 'opacity-50 pointer-events-none filter grayscale' : 'opacity-100'}`}>
                    
                    <h3 className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-widest mb-4 opacity-60">System & Critical</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        <NotificationCard
                            title="Service Alerts"
                            description="Instant alerts for delays, cancellations, and route diversions."
                            icon={<AlertTriangleIcon />}
                            enabled={settings.serviceAlerts}
                            onToggle={() => toggleSetting('serviceAlerts')}
                            variant="critical"
                        />
                        <NotificationCard
                            title="Journey Reminders"
                            description="Notifications for when to leave and when your stop is near."
                            icon={<ClockIcon />}
                            enabled={settings.journeyReminders}
                            onToggle={() => toggleSetting('journeyReminders')}
                            variant="critical"
                        />
                    </div>

                    <h3 className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-widest mb-4 opacity-60">Preferences & Schedule</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        <NotificationCard
                            title="Haptic Feedback"
                            description="Vibrate on button clicks and alerts."
                            icon={<SmartphoneIcon />}
                            enabled={settings.haptics}
                            onToggle={() => toggleSetting('haptics')}
                        />
                        
                        <div className="sm:col-span-2">
                            <NotificationCard
                                title="Scheduled Quiet Hours"
                                description="Automatically mute notifications during specific times."
                                icon={<MoonIcon />}
                                enabled={settings.quietHours}
                                onToggle={() => toggleSetting('quietHours')}
                                extraContent={
                                    <div className="flex gap-2 items-center text-sm font-bold bg-black/10 p-2 rounded">
                                        <span>From</span>
                                        <input type="time" value={quietTimeStart} onChange={e => setQuietTimeStart(e.target.value)} className="bg-transparent border-b border-black" />
                                        <span>To</span>
                                        <input type="time" value={quietTimeEnd} onChange={e => setQuietTimeEnd(e.target.value)} className="bg-transparent border-b border-black" />
                                    </div>
                                }
                            />
                        </div>
                    </div>

                    <h3 className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-widest mb-4 opacity-60">Community & Extras</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        <NotificationCard
                            title="Gamification"
                            description="Badge unlocks, daily streak alerts, and point milestones."
                            icon={<GameIcon />}
                            enabled={settings.gamification}
                            onToggle={() => toggleSetting('gamification')}
                        />
                        <NotificationCard
                            title="Community"
                            description="Replies to your reports and likes on your gallery photos."
                            icon={<BellIcon />}
                            enabled={settings.community}
                            onToggle={() => toggleSetting('community')}
                        />
                        <NotificationCard
                            title="Email Digest"
                            description="Weekly summary of your travel stats and carbon savings."
                            icon={<MailIcon />}
                            enabled={settings.emailDigest}
                            onToggle={() => toggleSetting('emailDigest')}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
