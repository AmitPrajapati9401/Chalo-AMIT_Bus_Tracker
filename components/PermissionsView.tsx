
import React, { useState, useEffect } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

type PermissionStatus = 'prompt' | 'granted' | 'denied';
type PermissionName = 'microphone' | 'camera' | 'geolocation' | 'notifications';

// --- Icons ---
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const CameraIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>;
const MicIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>;
const BellIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const ShieldIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const DatabaseIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>;

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; disabled?: boolean }> = ({ checked, onChange, disabled }) => {
    const { design } = useDesign();
    
    const getTrackClasses = () => {
        const base = "w-14 h-8 flex items-center p-1 transition-all duration-300 cursor-pointer";
        const shape = (design === DesignStyle.NEUBRUTALISM || design === DesignStyle.CYBERPUNK) ? "rounded-none" : "rounded-full";
        const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : ''; 

        if (checked) {
            if (design === DesignStyle.NEUBRUTALISM) return `${base} ${shape} ${disabledClass} bg-[var(--color-primary)] border-2 border-[var(--color-foreground)]`;
            if (design === DesignStyle.CYBERPUNK) return `${base} ${shape} ${disabledClass} bg-[var(--color-primary)] border border-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]`;
            return `${base} ${shape} ${disabledClass} bg-[var(--color-primary)]`;
        } else {
            if (design === DesignStyle.NEUBRUTALISM) return `${base} ${shape} ${disabledClass} bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)]`;
            if (design === DesignStyle.CYBERPUNK) return `${base} ${shape} ${disabledClass} bg-black border border-[var(--color-secondary)]`;
            return `${base} ${shape} ${disabledClass} bg-[var(--color-secondary)]/50`;
        }
    };

    const getKnobClasses = () => {
        const base = "w-6 h-6 shadow-sm transform transition-transform duration-300 flex items-center justify-center";
        const shape = (design === DesignStyle.NEUBRUTALISM || design === DesignStyle.CYBERPUNK) ? "rounded-none" : "rounded-full";
        const color = checked ? "bg-[var(--color-text-on-primary)]" : "bg-[var(--color-foreground)]";
        const translate = checked ? "translate-x-6" : "translate-x-0";
        
        if (design === DesignStyle.NEUBRUTALISM) return `${base} ${shape} bg-white border-2 border-black ${translate}`;
        return `${base} ${shape} ${color} ${translate}`;
    };

    return (
        <button onClick={onChange} disabled={disabled} className="focus:outline-none">
            <div className={getTrackClasses()}>
                <div className={getKnobClasses()}>
                    {checked && design === DesignStyle.NEUBRUTALISM && <span className="text-[10px] font-black text-black">ON</span>}
                </div>
            </div>
        </button>
    );
}

const PermissionCard: React.FC<{
    label: string;
    description: string;
    status: PermissionStatus;
    onToggle: () => void;
    icon: React.ReactNode;
}> = ({ label, description, status, onToggle, icon }) => {
    const { design } = useDesign();
    const isGranted = status === 'granted';

    const getCardClasses = () => {
        const base = "relative p-6 flex flex-col justify-between h-full min-h-[180px] transition-all duration-300 group overflow-hidden";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-xl shadow-sm border border-[var(--color-foreground)]/10 hover:shadow-md`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/20 rounded-3xl`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-sm`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/60 border border-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)]`;
            case DesignStyle.NEUBRUTALISM:
            default: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[6px_6px_0px_var(--color-foreground)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_var(--color-foreground)]`;
        }
    };

    const getStatusBadge = () => {
        const base = "text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider border";
        if (isGranted) return <span className={`${base} bg-green-500 text-white border-green-600`}>Active</span>;
        if (status === 'denied') return <span className={`${base} bg-red-500 text-white border-red-600`}>Denied</span>;
        return <span className={`${base} bg-yellow-400 text-black border-yellow-500`}>Prompt</span>;
    };

    return (
        <div className={getCardClasses()}>
            {/* Background Icon Decoration */}
            <div className={`absolute -right-4 -bottom-4 opacity-5 transform scale-150 rotate-[-15deg] pointer-events-none text-[var(--color-foreground)]`}>
                {React.cloneElement(icon as React.ReactElement<any>, { width: 100, height: 100 })}
            </div>

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-3 rounded-xl ${isGranted ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'bg-[var(--color-secondary)]/50 text-[var(--color-foreground)]'} transition-colors`}>
                    {icon}
                </div>
                {getStatusBadge()}
            </div>

            <div className="relative z-10">
                <h3 className="font-bold text-xl text-[var(--color-foreground)] leading-none mb-2">{label}</h3>
                <p className="text-xs font-medium text-[var(--color-foreground)]/70 mb-4 min-h-[2.5em]">{description}</p>
                
                <div className="flex justify-between items-center pt-4 border-t border-[var(--color-foreground)]/10">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-50">Access</span>
                    <ToggleSwitch checked={isGranted} onChange={onToggle} disabled={status === 'denied'} />
                </div>
            </div>
        </div>
    );
}

export const PermissionsView: React.FC = () => {
    const { design } = useDesign();
    const [permissions, setPermissions] = useState<Record<PermissionName, PermissionStatus>>({
        geolocation: 'prompt',
        camera: 'prompt',
        microphone: 'prompt',
        notifications: 'prompt'
    });

    useEffect(() => {
        // Mock check
        const checkStatus = async () => {
             // In a real app, navigator.permissions would be used here
             // For visual demo, we keep default state
        };
        checkStatus();
    }, []);

    const requestPermission = async (name: PermissionName) => {
        // Mock toggle logic for UI demonstration
        setPermissions(prev => ({
            ...prev,
            [name]: prev[name] === 'granted' ? 'prompt' : 'granted'
        }));
    };

    const handleClearStorage = () => {
        if(confirm("This will clear all saved settings, history, and offline data. Continue?")) {
            localStorage.clear();
            alert("App data cleared. Please restart the app.");
            window.location.reload();
        }
    }

    const getHeaderClasses = () => {
        const base = "p-8 rounded-3xl mb-6 text-center relative overflow-hidden";
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)]`;
            default: return `${base} bg-[var(--color-primary)]/10 border-2 border-[var(--color-primary)]/20`;
        }
    }

    return (
        <div className="flex-grow overflow-y-auto p-4 md:p-6 bg-[var(--color-background)]">
            <div className="max-w-5xl mx-auto">
                
                {/* Hero Header */}
                <div className={getHeaderClasses()}>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
                        <ShieldIcon />
                    </div>
                    <div className="relative z-10">
                        <h1 className="text-4xl font-black text-[var(--color-foreground)] mb-2 font-vt323 uppercase tracking-tighter">Privacy Control</h1>
                        <p className="text-[var(--color-foreground)]/80 max-w-md mx-auto text-sm font-medium">
                            You are in control. Manage how Chalo-Amit accesses your device features to provide a seamless transit experience.
                        </p>
                    </div>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <PermissionCard
                        label="Location Services"
                        description="Essential for live bus tracking, finding nearby stops, and journey planning."
                        status={permissions.geolocation}
                        onToggle={() => requestPermission('geolocation')}
                        icon={<MapPinIcon />}
                    />
                    <PermissionCard
                        label="Camera Access"
                        description="Used for AR navigation features and scanning ticket QR codes."
                        status={permissions.camera}
                        onToggle={() => requestPermission('camera')}
                        icon={<CameraIcon />}
                    />
                    <PermissionCard
                        label="Microphone"
                        description="Enables voice commands for hands-free route searching and accessibility."
                        status={permissions.microphone}
                        onToggle={() => requestPermission('microphone')}
                        icon={<MicIcon />}
                    />
                    <PermissionCard
                        label="Push Notifications"
                        description="Receive real-time alerts about bus delays, arrivals, and service changes."
                        status={permissions.notifications}
                        onToggle={() => requestPermission('notifications')}
                        icon={<BellIcon />}
                    />
                </div>

                <div className={`p-6 rounded-2xl flex items-center justify-between shadow-sm border transition-colors ${design === DesignStyle.CYBERPUNK ? 'bg-black border-red-500' : 'bg-red-50 border-red-100'}`}>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-100 rounded-full text-red-600">
                            <DatabaseIcon />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-red-900">Data & Storage</h3>
                            <p className="text-sm text-red-700/70">Clear all local cached data (History, Settings, Offline Maps)</p>
                        </div>
                    </div>
                    <button onClick={handleClearStorage} className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg text-xs uppercase tracking-wide hover:bg-red-700 transition-colors">
                        Clear Data
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-xs text-[var(--color-foreground)]/50">
                        System permissions can be reset in your browser settings. <br/>
                        Denied permissions may limit app functionality.
                    </p>
                </div>
            </div>
        </div>
    );
};
