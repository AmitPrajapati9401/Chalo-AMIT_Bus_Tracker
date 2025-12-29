
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, CommunityImage, LeaderboardEntry } from '../types';

// --- Mock Data ---
const mockBusImages: CommunityImage[] = [
    { id: 'img1', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1569922251398-3841a8a25a83?q=80&w=800', title: 'Double Decker Nostalgia', author: 'PixelPatel', likes: 152 },
    { id: 'img2', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1619623513417-0f8a84598972?q=80&w=800', title: 'Red Beast A-115', author: 'ClickerChavan', likes: 98 },
    { id: 'img3', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800', title: 'Monsoon Magic', author: 'RainsOfMumbai', likes: 210 },
    { id: 'img4', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1598513997869-75b2b5a1e2f3?q=80&w=800', title: 'Morning Rush', author: 'ShutterSharma', likes: 77 },
    { id: 'img5', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=800', title: 'Depot Life', author: 'BusLover99', likes: 45 },
    { id: 'img6', type: 'bus', imageUrl: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?q=80&w=800', title: 'Vintage Vibes', author: 'OldMumbai', likes: 330 },
];

const mockStopImages: CommunityImage[] = [
    { id: 'stop1', type: 'stop', imageUrl: 'https://images.unsplash.com/photo-1570125909248-335f308d9609?q=80&w=800', title: 'CSMT Heritage', author: 'ArchiLover', likes: 120 },
    { id: 'stop2', type: 'stop', imageUrl: 'https://images.unsplash.com/photo-1599882264342-5559d2a7159c?q=80&w=800', title: 'Bandra Sea Link View', author: 'SunsetSnapper', likes: 180 },
    { id: 'stop3', type: 'stop', imageUrl: 'https://images.unsplash.com/photo-1519145897500-82d830d1c93c?q=80&w=800', title: 'Rainy Day Stop', author: 'MonsoonMood', likes: 92 },
];

const mockLeaderboard: LeaderboardEntry[] = [
    { rank: 1, name: 'RainsOfMumbai', points: 1520, avatar: '📸' },
    { rank: 2, name: 'SunsetSnapper', points: 1350, avatar: '🌅' },
    { rank: 3, name: 'PixelPatel', points: 1100, avatar: '🚍' },
    { rank: 4, name: 'ClickerChavan', points: 850, avatar: '👀' },
    { rank: 5, name: 'ArchiLover', points: 720, avatar: '🏛️' },
];

// --- Image Card Component ---
const ImageCard: React.FC<{ image: CommunityImage }> = ({ image }) => {
    const { design } = useDesign();
    const [likes, setLikes] = useState(image.likes);
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isLiked) {
            setLikes(l => l - 1);
        } else {
            setLikes(l => l + 1);
        }
        setIsLiked(!isLiked);
    };

    const getCardClasses = () => {
        switch(design) {
            case DesignStyle.NEUBRUTALISM:
                return "mb-4 break-inside-avoid relative group border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)] overflow-hidden bg-[var(--color-background)]";
            case DesignStyle.GLASSMORPHISM:
                return "mb-4 break-inside-avoid relative group rounded-xl overflow-hidden shadow-lg bg-white/10 border border-white/20 backdrop-blur-md transition-all hover:bg-white/20";
            case DesignStyle.CYBERPUNK:
                return "mb-4 break-inside-avoid relative group border border-[var(--color-primary)] bg-black/50 shadow-[0_0_10px_var(--color-primary)] overflow-hidden";
            case DesignStyle.MATERIAL3:
                return "mb-4 break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md bg-[var(--color-background)] transition-shadow hover:shadow-xl";
            default: // Flat, Ghibli
                return "mb-4 break-inside-avoid relative group rounded-lg overflow-hidden shadow-sm border border-[var(--color-foreground)]/10 bg-[var(--color-background)] transition-shadow hover:shadow-md";
        }
    }

    return (
        <div className={getCardClasses()}>
            <img 
                src={image.imageUrl} 
                alt={image.title} 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg tracking-wide leading-none mb-1">{image.title}</h3>
                <p className="text-white/80 text-xs font-mono mb-3">@{image.author}</p>
                <div className="flex justify-between items-center">
                    <button 
                        onClick={handleLike} 
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-sm border transition-colors ${isLiked ? 'bg-red-500/30 border-red-500 text-red-400' : 'bg-white/20 border-white/30 text-white hover:bg-white/30'}`}
                    >
                        <span className={`text-lg ${isLiked ? 'animate-bounce' : ''}`}>
                            {isLiked ? '❤️' : '🤍'}
                        </span>
                        <span className="font-bold text-sm">{likes}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Podium Component ---
const Podium: React.FC<{ entries: LeaderboardEntry[] }> = ({ entries }) => {
    const { design } = useDesign();
    const [first, second, third] = entries;
    
    const getPodiumStyle = (height: string) => {
        const base = `w-20 md:w-32 ${height} flex items-end justify-center pb-4 transition-all duration-300`;
        
        switch(design) {
            case DesignStyle.NEUBRUTALISM:
                return `${base} border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)]`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} backdrop-blur-md border border-white/30 shadow-lg rounded-t-xl`;
            case DesignStyle.CYBERPUNK:
                return `${base} border border-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)] bg-opacity-50`;
            default:
                return `${base} rounded-t-lg shadow-md bg-opacity-90`;
        }
    };

    const PodiumStep = ({ entry, rank, height, bgColor }: { entry: LeaderboardEntry, rank: number, height: string, bgColor: string }) => (
        <div className="flex flex-col items-center">
            <div className="mb-3 text-center animate-fade-in-up">
                <div className="text-4xl mb-1 filter drop-shadow-md">{entry.avatar}</div>
                <p className="font-bold text-sm md:text-base text-[var(--color-foreground)] truncate max-w-[100px]">{entry.name}</p>
                <p className="text-xs font-mono text-[var(--color-foreground)]/70">{entry.points} pts</p>
            </div>
            <div className={`${getPodiumStyle(height)} ${bgColor}`}>
                <span className="text-4xl font-black text-[var(--color-text-on-primary)] opacity-80 drop-shadow-md">{rank}</span>
            </div>
        </div>
    );

    return (
        <div className="flex items-end justify-center gap-4 mb-12 mt-8 px-4 border-b-2 border-dashed border-[var(--color-foreground)]/20 pb-12">
            {second && <PodiumStep entry={second} rank={2} height="h-32" bgColor="bg-gray-400" />}
            {first && <PodiumStep entry={first} rank={1} height="h-48" bgColor="bg-yellow-400" />}
            {third && <PodiumStep entry={third} rank={3} height="h-24" bgColor="bg-orange-400" />}
        </div>
    );
};

// --- Main Gallery Component ---
export const CommunityGallery: React.FC = () => {
    const { design } = useDesign();
    const [activeTab, setActiveTab] = useState<'bus' | 'stop' | 'leaderboard'>('bus');

    const getTabClasses = (isActive: boolean) => {
        const base = "px-6 py-2 transition-all duration-200";
        
        switch (design) {
            case DesignStyle.NEUBRUTALISM:
                return `${base} font-black uppercase tracking-wider border-2 border-[var(--color-foreground)] ${
                    isActive 
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[4px_4px_0px_var(--color-foreground)] translate-x-[-2px] translate-y-[-2px]' 
                    : 'bg-[var(--color-background)] text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]'
                }`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} font-bold rounded-full backdrop-blur-md border border-white/20 ${
                    isActive
                    ? 'bg-white/30 text-white border-white/50 shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`;
            case DesignStyle.CYBERPUNK:
                return `${base} font-vt323 uppercase text-lg tracking-widest border border-[var(--color-primary)] ${
                    isActive
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-[0_0_10px_var(--color-primary)]'
                    : 'text-[var(--color-primary)] hover:bg-[var(--color-primary)]/20'
                }`;
            case DesignStyle.MATERIAL3:
                return `${base} font-bold rounded-full ${
                    isActive
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] shadow-md'
                    : 'bg-[var(--color-secondary)] text-[var(--color-foreground)] hover:bg-[var(--color-secondary)]/80'
                }`;
            default:
                return `${base} font-bold rounded-lg ${
                    isActive
                    ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]'
                    : 'bg-[var(--color-secondary)] text-[var(--color-foreground)] hover:brightness-95'
                }`;
        }
    };

    const getListContainerClasses = () => {
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return "border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)] bg-[var(--color-background)]";
            case DesignStyle.GLASSMORPHISM: return "bg-white/10 backdrop-blur-md border border-white/20 rounded-xl";
            case DesignStyle.CYBERPUNK: return "border border-[var(--color-primary)] bg-black/50 shadow-[0_0_10px_var(--color-primary)]";
            case DesignStyle.MATERIAL3: return "bg-[var(--color-background)] rounded-2xl shadow-md";
            default: return "bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-lg shadow-sm";
        }
    }

    return (
        <div className="w-full h-full bg-[var(--color-background)] overflow-y-auto custom-scrollbar">
            <div className="p-6 md:p-10 max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-5xl md:text-7xl font-black text-[var(--color-foreground)] mb-4 uppercase tracking-tight font-vt323">Community Gallery</h1>
                    <p className="text-[var(--color-foreground)] max-w-xl mx-auto text-lg font-medium opacity-80">
                        Snap, share, and celebrate the city's transit culture.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                    <button onClick={() => setActiveTab('bus')} className={getTabClasses(activeTab === 'bus')}>Bus Spotting</button>
                    <button onClick={() => setActiveTab('stop')} className={getTabClasses(activeTab === 'stop')}>Stop Photos</button>
                    <button onClick={() => setActiveTab('leaderboard')} className={getTabClasses(activeTab === 'leaderboard')}>Top Contributors</button>
                </div>
                
                {/* Content */}
                {activeTab === 'leaderboard' ? (
                    <div className="max-w-3xl mx-auto">
                        <Podium entries={mockLeaderboard} />
                        
                        {/* List for remaining ranks */}
                        <div className={`overflow-hidden ${getListContainerClasses()}`}>
                            {mockLeaderboard.slice(3).map((entry) => (
                                <div key={entry.rank} className="flex items-center justify-between p-4 border-b border-[var(--color-foreground)]/10 last:border-b-0 hover:bg-[var(--color-secondary)]/20 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <span className="font-black text-xl w-8 text-[var(--color-foreground)]/50">#{entry.rank}</span>
                                        <span className="text-2xl">{entry.avatar}</span>
                                        <span className="font-bold text-lg text-[var(--color-foreground)]">{entry.name}</span>
                                    </div>
                                    <span className="font-mono font-bold bg-[var(--color-secondary)] text-[var(--color-foreground)] px-3 py-1 rounded-md text-sm">
                                        {entry.points} pts
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Masonry Grid */
                    <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
                        {(activeTab === 'bus' ? mockBusImages : mockStopImages).map(img => (
                            <ImageCard key={img.id} image={img} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
