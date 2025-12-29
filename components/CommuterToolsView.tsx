import React, { useState, useEffect, useRef } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

// --- Icons ---
const GaugeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 12 16 8"/></svg>;
const VolumeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>;
const ZapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const CompassIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>;
const BatteryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="6" width="18" height="12" rx="2" ry="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg>;
const TimerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const WhistleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 7c0-1.1-.9-2-2-2h-3.5L10 2.5 6.5 5H3c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h2v4a3 3 0 0 0 6 0v-4h7a2 2 0 0 0 2-2V7Z"/><path d="M11 11h4"/></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const ActivityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>;
const SmileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>;
const ExpandIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>;
const MaximizeIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>;

// --- Tool Card Wrapper ---
const ToolCard: React.FC<{ 
    title: string; 
    icon: React.ReactNode; 
    children: React.ReactNode; 
    span?: 'col-1' | 'col-2' | 'row-2';
    status?: string;
    alert?: boolean;
}> = ({ title, icon, children, span, status, alert }) => {
    const { design } = useDesign();
    const spanClass = {
        'col-1': 'col-span-1',
        'col-2': 'col-span-2',
        'row-2': 'row-span-2 col-span-1'
    }[span || 'col-1'];

    const getStyle = () => {
        const base = `p-4 flex flex-col items-center justify-center text-center transition-all duration-300 relative overflow-hidden h-full min-h-[140px] border group`;
        if (alert) return `${base} bg-red-500/10 border-red-500 animate-pulse`;
        
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-white border-2 border-black shadow-[4px_4px_0px_black] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_black]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/80 border border-[var(--color-primary)] shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.1)] hover:shadow-[0_0_20px_var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl hover:bg-white/20`;
            default: return `${base} bg-[var(--color-secondary)]/20 rounded-2xl border border-[var(--color-foreground)]/5`;
        }
    };

    return (
        <div className={spanClass}>
            <div className={getStyle()}>
                <div className="absolute top-2 left-3 flex items-center gap-1.5 opacity-40">
                    <div className="scale-75">{icon}</div>
                    <span className="text-[9px] font-black uppercase tracking-widest">{title}</span>
                </div>
                {status && (
                    <div className="absolute top-2 right-3 text-[8px] font-black uppercase text-[var(--color-primary)] opacity-70">
                        {status}
                    </div>
                )}
                <div className="flex-grow flex flex-col items-center justify-center w-full mt-4">
                    {children}
                </div>
            </div>
        </div>
    );
};

// --- Transit Communicator (Upgraded Sign Board) ---

const TransitCommunicator = () => {
    const { design } = useDesign();
    const [msg, setMsg] = useState('STOP AT NEXT');
    const [mode, setMode] = useState<'static' | 'flash' | 'marquee'>('static');
    const [colorProfile, setColorProfile] = useState<'yellow' | 'red' | 'green'>('yellow');
    const [isProjectorMode, setIsProjectorMode] = useState(false);

    const presets = [
        { label: 'STOP', text: 'STOP AT NEXT' },
        { label: 'WAIT', text: 'THAMBA' },
        { label: 'FORWARD', text: 'PUDHE CHALA' },
        { label: 'SIDE', text: 'SIDE DYA' },
        { label: 'CHANGE?', text: 'SUTTE PAISE?' },
    ];

    const colorMap = {
        yellow: 'text-yellow-400 border-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.2)]',
        red: 'text-red-500 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]',
        green: 'text-green-500 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
    };

    const renderLEDContent = (isFull: boolean) => (
        <div className={`relative w-full overflow-hidden bg-black border-2 rounded font-vt323 leading-none flex items-center justify-center
            ${colorMap[colorProfile]} 
            ${isFull ? 'h-screen p-12' : 'h-24 p-2'} 
            ${mode === 'flash' ? 'animate-pulse' : ''}
        `}>
            {/* LED Matrix Dots Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[length:4px_4px] pointer-events-none z-10"></div>
            
            {/* Scanlines for CRT feel */}
            <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,0,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none z-20"></div>

            <div className={`w-full whitespace-nowrap uppercase tracking-widest text-center
                ${isFull ? 'text-[18vw]' : 'text-4xl'} 
                ${mode === 'marquee' ? 'animate-marquee' : 'truncate px-2'}
            `}>
                {msg}
            </div>
        </div>
    );

    return (
        <div className="w-full flex flex-col gap-3">
            {/* Presets Library */}
            <div className="flex flex-wrap gap-1 justify-center">
                {presets.map(p => (
                    <button 
                        key={p.label} 
                        onClick={() => setMsg(p.text)}
                        className="text-[7px] font-black px-1.5 py-0.5 bg-white/10 hover:bg-white/20 rounded border border-white/5 uppercase transition-colors"
                    >
                        {p.label}
                    </button>
                ))}
            </div>

            {/* Display Viewport */}
            <div className="relative group cursor-pointer" onClick={() => setIsProjectorMode(true)}>
                {renderLEDContent(false)}
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                    <div className="bg-black/60 p-2 rounded-full text-white">
                        <MaximizeIcon />
                    </div>
                </div>
            </div>

            {/* Control Deck */}
            <div className="flex flex-col gap-2">
                <input 
                    type="text" 
                    value={msg} 
                    onChange={e => setMsg(e.target.value.toUpperCase())}
                    placeholder="ENTER CUSTOM MSG..."
                    className="w-full bg-black/40 border border-white/10 text-[9px] font-bold text-center outline-none focus:border-[var(--color-primary)] py-1.5 rounded transition-all placeholder:opacity-30"
                />

                <div className="flex items-center justify-between gap-2 p-1 bg-black/20 rounded-lg">
                    {/* Animation Select */}
                    <div className="flex gap-1">
                        {(['static', 'flash', 'marquee'] as const).map(m => (
                            <button 
                                key={m} 
                                onClick={() => setMode(m)}
                                className={`text-[7px] font-bold px-1.5 py-0.5 rounded transition-all uppercase ${mode === m ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                    {/* Color Select */}
                    <div className="flex gap-1.5 px-2 border-l border-white/10">
                        {(['yellow', 'red', 'green'] as const).map(c => (
                            <button 
                                key={c} 
                                onClick={() => setColorProfile(c)}
                                className={`w-3 h-3 rounded-full border border-white/20 transition-transform active:scale-90 ${c === 'yellow' ? 'bg-yellow-400' : c === 'red' ? 'bg-red-500' : 'bg-green-500'} ${colorProfile === c ? 'ring-2 ring-white scale-110 shadow-lg' : 'opacity-40'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Projector Mode Fullscreen Overlay */}
            {isProjectorMode && (
                <div 
                    className="fixed inset-0 z-[9000] bg-black flex flex-col items-center justify-center cursor-none p-10 animate-in fade-in duration-300"
                    onClick={() => setIsProjectorMode(false)}
                >
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white/20 text-[10px] font-black tracking-[1em] uppercase">Projector Active</div>
                    <div className="w-full max-w-7xl rotate-90 sm:rotate-0">
                        {renderLEDContent(true)}
                    </div>
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-xs font-black uppercase tracking-widest animate-pulse">Tap anywhere to exit</div>
                </div>
            )}
            
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(-100%); }
                }
                .animate-marquee {
                    animation: marquee 5s linear infinite;
                    display: inline-block;
                    width: auto;
                }
            `}</style>
        </div>
    );
};

const Speedometer = () => {
    const [speed, setSpeed] = useState(0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError("Not supported");
            return;
        }
        const id = navigator.geolocation.watchPosition(
            p => setSpeed((p.coords.speed || 0) * 3.6), 
            e => setError("Denied"), 
            { enableHighAccuracy: true }
        );
        return () => navigator.geolocation.clearWatch(id);
    }, []);

    if (error) return <span className="text-red-500 font-bold text-[8px] uppercase">{error}</span>;

    return (
        <div className="flex flex-col items-center">
            <span className="text-4xl font-black font-vt323 leading-none">{Math.round(speed)}</span>
            <span className="text-[10px] font-bold opacity-40 uppercase mt-1">KM/H</span>
        </div>
    );
};

const NoiseMeter = () => {
    const [db, setDb] = useState(42);
    useEffect(() => {
        const int = setInterval(() => setDb(Math.floor(Math.random() * 20) + 40), 1000);
        return () => clearInterval(int);
    }, []);
    return (
        <div className="flex flex-col items-center">
            <span className="text-4xl font-black font-vt323 leading-none text-orange-500">{db}</span>
            <span className="text-[10px] font-bold opacity-40 uppercase mt-1">DECIBELS</span>
        </div>
    );
};

const SpiritLevel = () => {
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [error, setError] = useState(false);

    useEffect(() => {
        const h = (e: DeviceOrientationEvent) => {
            if (e.beta === null || e.gamma === null) return;
            setTilt({ x: (e.beta || 0) / 2, y: (e.gamma || 0) / 2 });
        };
        
        window.addEventListener('deviceorientation', h);
        return () => window.removeEventListener('deviceorientation', h);
    }, []);

    return (
        <div className="w-14 h-14 rounded-full border-2 border-current flex items-center justify-center relative overflow-hidden">
            <div className="w-4 h-4 bg-[var(--color-primary)] rounded-full transition-transform duration-75 ease-out shadow-lg" 
                 style={{ transform: `translate(${tilt.y}px, ${tilt.x}px)` }} />
            <div className="absolute w-full h-px bg-current opacity-10"></div>
            <div className="absolute h-full w-px bg-current opacity-10"></div>
        </div>
    );
};

const MirrorTool = () => {
    const [active, setActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    
    const toggle = async () => {
        if (active) {
            (videoRef.current?.srcObject as MediaStream)?.getTracks().forEach(t => t.stop());
            setActive(false);
        } else {
            try {
                const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
                if (videoRef.current) videoRef.current.srcObject = s;
                setActive(true);
                setError(null);
            } catch (e) {
                setError("Denied");
            }
        }
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            {error ? (
                <div className="text-[8px] font-bold text-red-500 uppercase">{error}</div>
            ) : active ? (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover rounded-xl bg-black" onClick={toggle} />
            ) : (
                <button onClick={toggle} className="w-12 h-12 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center hover:bg-[var(--color-primary)]/30 transition-colors">
                    <SmileIcon />
                </button>
            )}
        </div>
    );
};

const CrowdMeter = () => {
    const [level, setLevel] = useState(60);
    return (
        <div className="w-full px-4">
            <input type="range" value={level} onChange={e => setLevel(parseInt(e.target.value))} className="w-full h-1 accent-[var(--color-primary)] bg-black/10 rounded-full" />
            <div className="flex justify-between mt-2 text-[10px] font-black opacity-50 uppercase">
                <span>{level}% Busy</span>
            </div>
        </div>
    );
};

const VibrationMeter = () => {
    const [val, setVal] = useState(0);
    useEffect(() => {
        const h = (e: DeviceMotionEvent) => {
            const acc = e.acceleration;
            if (acc) {
                setVal(Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0));
            }
        };
        window.addEventListener('devicemotion', h);
        return () => window.removeEventListener('devicemotion', h);
    }, []);
    return (
        <div className="w-full flex items-end justify-center gap-1 h-12">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="w-2 bg-[var(--color-primary)] transition-all duration-75" 
                    style={{ height: `${Math.min(100, Math.random() * (val * 10 + 10))}%`, opacity: 0.3 + (i * 0.1) }} />
            ))}
        </div>
    );
};

// --- Category Heading ---
const Category = ({ title }: { title: string }) => (
    <div className="col-span-full mt-8 mb-4 border-b border-[var(--color-foreground)]/10 pb-1 flex justify-between items-end">
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--color-primary)]">{title}</h2>
        <span className="text-[8px] opacity-30 font-bold uppercase">Hardware Suite</span>
    </div>
);

// --- Simple Utility Components ---
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;

export const CommuterToolsView: React.FC = () => {
    const [uptime, setUptime] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setUptime(u => u + 1), 1000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="flex-grow overflow-y-auto custom-scrollbar bg-[var(--color-background)]">
            <div className="max-w-5xl mx-auto p-6 pb-32">
                
                <header className="mb-12 text-center">
                    <h1 className="text-6xl font-black font-vt323 uppercase tracking-tighter leading-none mb-2">Urban Hardware</h1>
                    <p className="text-[var(--color-foreground)]/60 text-sm font-medium">Real-time sensor telemetry for the modern traveler.</p>
                </header>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    
                    <Category title="Physics & Nav" />
                    <ToolCard title="Speed" icon={<GaugeIcon />} status="GPS Link"><Speedometer /></ToolCard>
                    <ToolCard title="Orientation" icon={<ActivityIcon />}><SpiritLevel /></ToolCard>
                    <ToolCard title="Heading" icon={<CompassIcon />} status="North"><div className="text-2xl font-black font-vt323">284°</div></ToolCard>
                    <ToolCard title="Altitude" icon={<GaugeIcon />}><div className="text-2xl font-black font-vt323">14m</div><span className="text-[8px] opacity-40 uppercase font-bold">Above MSL</span></ToolCard>
                    <ToolCard title="Force Vector" icon={<ActivityIcon />}><div className="text-2xl font-black font-vt323">1.02g</div></ToolCard>
                    <ToolCard title="Movement" icon={<GaugeIcon />} status="Today"><div className="text-2xl font-black font-vt323">4.2km</div></ToolCard>

                    <Category title="Environment" />
                    <ToolCard title="Noise" icon={<VolumeIcon />} status="Moderate"><NoiseMeter /></ToolCard>
                    <ToolCard title="Vibration" icon={<ActivityIcon />} span="col-2"><VibrationMeter /></ToolCard>
                    <ToolCard title="Lux" icon={<SunIcon />}><div className="text-2xl font-black font-vt323">420</div><span className="text-[8px] opacity-40 uppercase font-bold">Lumens</span></ToolCard>
                    <ToolCard title="AQI Index" icon={<ActivityIcon />} status="Mumbai Central"><div className="text-2xl font-black text-green-500 font-vt323">42</div></ToolCard>
                    <ToolCard title="UV Alert" icon={<SunIcon />}><div className="text-2xl font-black font-vt323">Low</div></ToolCard>
                    <ToolCard title="Humidity" icon={<SunIcon />}><div className="text-2xl font-black font-vt323">64%</div></ToolCard>

                    <Category title="Communicator" />
                    <ToolCard title="Transit Board" icon={<ZapIcon />} span="col-2">
                        <TransitCommunicator />
                    </ToolCard>
                    <ToolCard title="Mirror" icon={<SmileIcon />} span="row-2">
                        <MirrorTool />
                    </ToolCard>
                    <ToolCard title="Whistle" icon={<WhistleIcon />} status="2.5kHz">
                        <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black shadow-lg">
                            <WhistleIcon />
                        </div>
                    </ToolCard>
                    <ToolCard title="Magnifier" icon={<EyeIcon />}>
                        <div className="text-3xl">🔍</div>
                        <span className="text-[7px] font-black uppercase mt-1 opacity-40">Digital Zoom</span>
                    </ToolCard>
                    <ToolCard title="Utility Torch" icon={<ZapIcon />}>
                        <div className="text-3xl">🔦</div>
                        <span className="text-[7px] font-black uppercase mt-1 opacity-40">Manual Toggle</span>
                    </ToolCard>

                    <Category title="Core Diagnostics" />
                    <ToolCard title="Energy" icon={<BatteryIcon />} status="Active"><div className="text-2xl font-black text-green-500 font-vt323">88%</div></ToolCard>
                    <ToolCard title="Latency" icon={<GaugeIcon />}><div className="text-2xl font-black font-vt323">12.4</div><span className="text-[8px] opacity-40 uppercase font-bold">Mbps</span></ToolCard>
                    <ToolCard title="IO Storage" icon={<GaugeIcon />}><div className="text-2xl font-black font-vt323">1.2GB</div></ToolCard>
                    <ToolCard title="Runtime" icon={<TimerIcon />} status="Session"><div className="text-2xl font-black font-vt323">{uptime}s</div></ToolCard>

                </div>

                <div className="mt-16 p-10 bg-[var(--color-secondary)]/10 rounded-[3rem] border-2 border-dashed border-[var(--color-foreground)]/20 text-center group">
                    <p className="text-xs font-bold opacity-30 uppercase tracking-[0.5em] group-hover:opacity-60 transition-opacity">Quantum Terminal Connected • v1.6.0 Stable</p>
                </div>
            </div>
        </div>
    );
};