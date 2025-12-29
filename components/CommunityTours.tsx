import React, { useState } from 'react';
import { Tour, TourStep, DesignStyle } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { BrutalistButton } from './BrutalistButton';

// --- Mock Data ---
const mockTours: Tour[] = [
    {
        id: 'tour1',
        title: 'Historic South Mumbai',
        author: 'MumbaiHeritage',
        description: 'A journey through the colonial architecture and oldest parts of the city, accessible via the A-115 route.',
        coverImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=800',
        steps: [
            { title: 'CSMT Station', busRoute: 'A-115', description: 'Start at the grand UNESCO heritage site.' },
            { title: 'Flora Fountain', busRoute: 'A-115', description: 'Walk through the art district.' },
            { title: 'Gateway of India', busRoute: 'A-115', description: 'End with a sea view.' },
        ],
        duration: '3 Hours',
        difficulty: 'Easy',
        rating: 4.9
    },
    {
        id: 'tour2',
        title: 'Coastal Sunset Ride',
        author: 'BeachBum_99',
        description: 'Hop from beach to beach using the scenic coastal bus route connecting Bandra to Versova.',
        coverImage: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=800',
        steps: [
            { title: 'Bandra Fort', busRoute: 'Bus 211', description: 'Catch the view of the Sea Link.' },
            { title: 'Juhu Beach', busRoute: 'Bus 231', description: 'Famous for street food and sunsets.' },
            { title: 'Versova Rock Beach', busRoute: 'Bus 251', description: 'A quieter end to the evening.' },
        ],
        duration: '2.5 Hours',
        difficulty: 'Moderate',
        rating: 4.5
    },
    {
        id: 'tour3',
        title: 'Street Food Safari',
        author: 'FoodiePriya',
        description: 'The ultimate guide to eating your way through Dadar and Matunga. Empty stomach required!',
        coverImage: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800',
        steps: [
            { title: 'Dadar Station (W)', busRoute: 'Walk', description: 'Vada Pav at Ashok Vada Pav.' },
            { title: 'Shivaji Park', busRoute: 'Bus 27', description: 'Light snacks and sea breeze.' },
            { title: 'Matunga Circle', busRoute: 'Bus 83', description: 'Authentic South Indian coffee.' },
        ],
        duration: '4 Hours',
        difficulty: 'Easy',
        rating: 4.7
    }
];

// --- Tour Card Component ---
const TourCard: React.FC<{ tour: Tour }> = ({ tour }) => {
    const { design } = useDesign();

    const getBadgeColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Easy': return 'bg-green-100 text-green-800';
            case 'Moderate': return 'bg-yellow-100 text-yellow-800';
            case 'Hard': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const cardClasses = {
        [DesignStyle.FLAT]: "bg-[var(--color-background)] rounded-xl shadow-sm border border-[var(--color-foreground)]/10 overflow-hidden group",
        [DesignStyle.MATERIAL3]: "bg-[var(--color-background)] rounded-3xl shadow-md overflow-hidden group transition-all hover:shadow-lg",
        [DesignStyle.GLASSMORPHISM]: "bg-black/20 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden group hover:bg-black/30",
        [DesignStyle.GHIBLI]: "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-sm overflow-hidden group",
        [DesignStyle.CYBERPUNK]: "bg-black/50 border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)] overflow-hidden group",
        [DesignStyle.NEUBRUTALISM]: "bg-[var(--color-background)] border-2 border-[var(--color-foreground)] shadow-[4px_4px_0px_var(--color-foreground)] overflow-hidden group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_var(--color-foreground)] transition-all"
    };

    return (
        <div className={cardClasses[design] || cardClasses[DesignStyle.NEUBRUTALISM]}>
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                <img 
                    src={tour.coverImage} 
                    alt={tour.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                
                {/* Overlay Content */}
                <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${getBadgeColor(tour.difficulty)}`}>
                            {tour.difficulty}
                        </span>
                        <span className="text-[10px] font-bold bg-white/20 text-white backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1">
                            ⏱ {tour.duration}
                        </span>
                        <span className="text-[10px] font-bold bg-yellow-400 text-black px-2 py-1 rounded-full flex items-center gap-1 ml-auto">
                            ★ {tour.rating}
                        </span>
                    </div>
                    <h3 className="text-2xl font-black text-white leading-none mb-1 drop-shadow-md uppercase font-vt323 tracking-wide">{tour.title}</h3>
                    <p className="text-white/80 text-xs font-medium font-mono">by @{tour.author}</p>
                </div>
            </div>

            {/* Details Section */}
            <div className="p-5">
                <p className="text-[var(--color-foreground)] text-sm mb-4 line-clamp-2 opacity-80">{tour.description}</p>
                
                {/* Timeline Preview */}
                <div className="relative pl-4 border-l-2 border-[var(--color-foreground)]/20 mb-6 space-y-4">
                    {tour.steps.map((step, i) => (
                        <div key={i} className="relative">
                            <div className="absolute -left-[21px] top-1 w-3 h-3 bg-[var(--color-primary)] rounded-full border-2 border-[var(--color-background)] shadow-sm"></div>
                            <p className="text-xs font-bold text-[var(--color-foreground)] uppercase tracking-wider">{step.title}</p>
                            <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-[10px] bg-[var(--color-secondary)]/30 px-1.5 py-0.5 rounded text-[var(--color-foreground)] font-mono font-bold border border-[var(--color-foreground)]/10">
                                    {step.busRoute}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <BrutalistButton className="w-full flex justify-between items-center !py-3 !text-sm">
                    <span>START TOUR</span>
                    <span>&rarr;</span>
                </BrutalistButton>
            </div>
        </div>
    );
};

// --- Create Tour Modal ---
const CreateTourModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const { design } = useDesign();
    if (!isOpen) return null;

    const modalClasses = {
        [DesignStyle.FLAT]: "bg-[var(--color-background)] rounded-xl shadow-xl border border-[var(--color-foreground)]/10",
        [DesignStyle.MATERIAL3]: "bg-[var(--color-background)] rounded-[2rem] shadow-2xl",
        [DesignStyle.GLASSMORPHISM]: "bg-black/60 backdrop-blur-xl border border-white/20 rounded-2xl",
        [DesignStyle.GHIBLI]: "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-xl",
        [DesignStyle.CYBERPUNK]: "bg-black/90 border border-[var(--color-primary)] shadow-[0_0_20px_var(--color-primary)]",
        [DesignStyle.NEUBRUTALISM]: "bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]"
    };

    const inputClasses = "w-full bg-[var(--color-secondary)]/30 p-3 border-2 border-[var(--color-foreground)]/20 focus:outline-none focus:border-[var(--color-primary)] font-bold rounded-md text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50";

    return (
         <div className="fixed inset-0 bg-black/80 z-[2000] flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
            <div className={`${modalClasses[design] || modalClasses[DesignStyle.NEUBRUTALISM]} p-6 md:p-8 w-full max-w-lg relative`} onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-2xl font-bold text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">&times;</button>
                
                <h3 className="text-3xl font-black mb-6 text-[var(--color-primary)] uppercase font-vt323">Craft Your Journey</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block font-bold text-xs uppercase tracking-wider mb-1 text-[var(--color-foreground)]/70">Tour Title</label>
                        <input type="text" placeholder="e.g., Best Coffee Spots" className={inputClasses} />
                    </div>
                    <div>
                        <label className="block font-bold text-xs uppercase tracking-wider mb-1 text-[var(--color-foreground)]/70">Description</label>
                        <textarea placeholder="Why should people take this tour?" rows={3} className={inputClasses} />
                    </div>
                    
                    <BrutalistButton onClick={() => { alert('Tour submitted for review!'); onClose(); }} className="w-full !py-4 !text-xl mt-4">
                        Submit for Review
                    </BrutalistButton>
                </div>
            </div>
        </div>
    );
};

// --- Main View Component ---
export const CommunityTours: React.FC = () => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    
    return (
        <div className="w-full h-full bg-[var(--color-background)] overflow-y-auto">
            <div className="p-6 md:p-10 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h1 className="text-5xl md:text-6xl font-black text-[var(--color-foreground)] mb-2 uppercase tracking-tight font-vt323">Community Tours</h1>
                        <p className="text-xl font-medium text-[var(--color-foreground)]/70 max-w-2xl">
                            Discover the city through the eyes of locals. Curated journeys for foodies, explorers, and history buffs.
                        </p>
                    </div>
                    <BrutalistButton onClick={() => setIsCreateModalOpen(true)} className="!px-8 !py-4 !text-lg whitespace-nowrap">
                        + Create Tour
                    </BrutalistButton>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {mockTours.map(tour => <TourCard key={tour.id} tour={tour} />)}
                </div>
            </div>
            <CreateTourModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
        </div>
    );
};
