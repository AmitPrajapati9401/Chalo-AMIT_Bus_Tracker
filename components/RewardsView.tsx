import React, { useState } from 'react';
import { DesignStyle, UserProfile, LeaderboardEntry, Achievement, Team } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { BrutalistButton } from './BrutalistButton';

interface RewardsViewProps {
    userProfile: UserProfile;
}

// --- MOCK DATA ---
const mockAchievements: Achievement[] = [
  { id: 'ach1', name: 'First Journey', description: 'Plan your first journey.', icon: '🎉', unlocked: true },
  { id: 'ach2', name: 'Night Owl', description: 'Take a bus after 11 PM.', icon: '🦉', unlocked: true },
  { id: 'ach3', name: 'Explorer', description: 'Visit 10 different bus stops.', icon: '🗺️', unlocked: true },
  { id: 'ach4', name: 'Weekend Warrior', description: 'Travel on a Saturday and Sunday.', icon: '⚔️', unlocked: false },
  { id: 'ach5', name: 'Eco-Warrior', description: 'Save 10kg of CO2.', icon: '🌳', unlocked: true },
];

const mockTeams: Team[] = [
    { name: 'Dadar Drivers', points: 12500, members: 15 },
    { name: 'Bandra Bandicoots', points: 11800, members: 12 },
    { name: 'Andheri Avengers', points: 9500, members: 20 },
]

const marketplaceItems = [
    { id: 'r1', name: 'Free Cutting Chai', cost: 50, icon: '☕', desc: 'Redeem at Dadar Stn' },
    { id: 'r2', name: '10% Off Monthly Pass', cost: 500, icon: '🎫', desc: 'Save on travel' },
    { id: 'r3', name: 'Unlock "Neon" Theme', cost: 1000, icon: '🎨', desc: 'App customization' },
    { id: 'r4', name: 'Donate to Green Mumbai', cost: 200, icon: '🌳', desc: 'Plant a tree' },
];

const mockLeaderboard: LeaderboardEntry[] = [
    { rank: 1, name: 'Rohan S.', points: 1250, avatar: '🏆' },
    { rank: 2, name: 'Priya K.', points: 1100, avatar: '🥈' },
    { rank: 3, name: 'You', points: 950, avatar: '😎' }, // Placeholder for user
    { rank: 4, name: 'Vikram P.', points: 850, avatar: '🥉' },
    { rank: 5, name: 'Aisha M.', points: 820, avatar: '🏅' },
];

// --- INTERNAL COMPONENTS ---

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => {
    const { design } = useDesign();
    return (
        <div className={`w-full h-6 ${design === DesignStyle.NEUBRUTALISM ? 'bg-[var(--color-secondary)] border-2 border-[var(--color-foreground)]' : 'bg-[var(--color-secondary)] rounded-full'}`}>
            <div 
                className={`h-full bg-[var(--color-primary)] transition-all duration-500 ${design !== DesignStyle.NEUBRUTALISM ? 'rounded-full' : ''}`} 
                style={{ width: `${progress}%` }} 
            />
        </div>
    );
};

const DailyChallengeCard: React.FC<{ dailyStreak: number }> = ({ dailyStreak }) => {
    const { design } = useDesign();
    const containerClass = design === DesignStyle.NEUBRUTALISM 
        ? "p-4 bg-[var(--color-secondary)]/50 border-2 border-[var(--color-foreground)] h-full"
        : "p-4 bg-[var(--color-secondary)]/50 rounded-lg h-full shadow-sm";

    const challenges = [
        { id: 1, text: "Rate one bus stop", points: 10, completed: true },
        { id: 2, text: "Plan a journey to a new place", points: 15, completed: false },
        { id: 3, text: "Check-in at 2 different stops", points: 10, completed: false },
    ];
    return (
        <div className={containerClass}>
            <div className="flex justify-between items-center mb-2">
                 <h3 className="font-bold text-lg text-[var(--color-foreground)]">Daily Challenges</h3>
                 <div className="text-center">
                    <p className="font-bold text-3xl">🔥</p>
                    <p className="text-xs font-bold">{dailyStreak} Day Streak</p>
                 </div>
            </div>
            <div className="space-y-2">
                {challenges.map(c => (
                    <div key={c.id} className={`p-2 rounded-md flex justify-between items-center ${c.completed ? 'bg-green-500/20 text-green-800' : 'bg-[var(--color-background)]'}`}>
                        <span className={c.completed ? 'line-through opacity-60' : ''}>{c.text}</span>
                        <span className="font-bold text-xs">+{c.points} pts</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---

export const RewardsView: React.FC<RewardsViewProps> = ({ userProfile }) => {
    const { design } = useDesign();
    const [leaderboardTab, setLeaderboardTab] = useState<'all' | 'weekly' | 'teams'>('all');
    
    // Calculate progress to next level (assuming 100 pts per level)
    const progress = (userProfile.points % 100);

    const getContainerClasses = () => {
        const base = "w-full max-w-4xl mx-auto my-8 p-6 md:p-8";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-lg shadow-lg border border-[var(--color-foreground)]/10`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-3xl shadow-xl`;
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]`;
            default: return base;
        }
    };

    const getListClasses = (isUser: boolean) => {
        const base = "p-3 flex items-center gap-4 transition-colors";
        const activeBorder = isUser ? 'border-2 border-[var(--color-primary)]' : 'border border-transparent';
        
        if (design === DesignStyle.NEUBRUTALISM) {
            return `${base} bg-[var(--color-secondary)]/50 border-2 border-[var(--color-foreground)] ${isUser ? '!border-[var(--color-primary)] bg-[var(--color-primary)]/10' : ''}`;
        }
        return `${base} bg-[var(--color-secondary)]/30 rounded-lg ${activeBorder}`;
    }

    const handleRedeem = (item: any) => {
        if (userProfile.points >= item.cost) {
            alert(`Redeemed ${item.name}! Check your email for the voucher code.`);
        } else {
            alert(`Not enough points! You need ${item.cost - userProfile.points} more.`);
        }
    };

    return (
        <div className="flex-grow overflow-y-auto bg-[var(--color-background)] h-full">
            <div className={getContainerClasses()}>
                <h1 className="text-4xl font-black text-center text-[var(--color-primary)] mb-8 tracking-tighter font-vt323">REWARDS</h1>

                <div className="space-y-8">
                    {/* --- TOP ROW: Profile and Challenges --- */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Profile Card */}
                        <div className={`text-center p-6 bg-[var(--color-secondary)]/50 h-full flex flex-col ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)]' : 'rounded-lg shadow-sm'}`}>
                            <p className="text-xl font-bold">{userProfile.name}</p>
                            <p className="text-6xl font-black text-[var(--color-foreground)] my-2">{userProfile.points} <span className="text-3xl text-[var(--color-foreground)]/70">PTS</span></p>
                            <p className="font-bold text-lg mb-4">Level {userProfile.level}</p>
                            <div className="w-full mt-auto">
                                <ProgressBar progress={progress} />
                                <p className="text-xs mt-1 text-right font-mono opacity-70">{100 - progress} pts to next level</p>
                            </div>
                        </div>
                        
                        {/* Daily Challenges Card */}
                        <DailyChallengeCard dailyStreak={userProfile.dailyStreak}/>
                    </div>
                    
                    {/* --- LEADERBOARD --- */}
                    <div>
                        <h3 className="text-xl font-bold text-[var(--color-foreground)] uppercase tracking-wider mb-3">Leaderboard</h3>
                        
                        {/* Tabs */}
                        <div className="flex justify-center gap-2 mb-4 border-b-2 border-[var(--color-foreground)]/20 pb-2">
                            <button onClick={() => setLeaderboardTab('all')} className={`px-4 py-2 font-bold ${leaderboardTab === 'all' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' : 'opacity-60'}`}>All-Time</button>
                            <button onClick={() => setLeaderboardTab('weekly')} className={`px-4 py-2 font-bold ${leaderboardTab === 'weekly' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' : 'opacity-60'}`}>Weekly</button>
                            <button onClick={() => setLeaderboardTab('teams')} className={`px-4 py-2 font-bold ${leaderboardTab === 'teams' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' : 'opacity-60'}`}>Teams</button>
                        </div>

                        {/* Leaderboard List */}
                        <div className="space-y-2">
                            {leaderboardTab === 'teams' ? (
                                mockTeams.map((team, index) => (
                                    <div key={team.name} className={getListClasses(false)}>
                                        <span className="font-bold text-lg w-8 text-center">{index + 1}</span>
                                        <span className="font-semibold flex-grow">{team.name} <span className="text-xs opacity-70">({team.members} members)</span></span>
                                        <span className="font-bold">{team.points} pts</span>
                                    </div>
                                ))
                            ) : (
                                mockLeaderboard.map(entry => (
                                    <div key={entry.rank} className={getListClasses(entry.name === userProfile.name || entry.name === 'You')}>
                                        <span className="font-bold text-lg w-8 text-center">{entry.rank}</span>
                                        <span className="text-2xl">{entry.avatar}</span>
                                        <span className="font-semibold flex-grow">{entry.name}</span>
                                        <span className="font-bold">{leaderboardTab === 'weekly' ? Math.floor(entry.points / 10) : entry.points} pts</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* --- ACHIEVEMENTS & MARKETPLACE --- */}
                    <div className="pt-8 border-t-2 border-dashed border-[var(--color-foreground)]/30">
                        
                        {/* Achievements Grid */}
                        <div className="mb-10">
                            <h3 className="text-xl font-bold text-[var(--color-foreground)] uppercase tracking-wider mb-4">Achievements</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                                {mockAchievements.map(ach => (
                                    <div key={ach.id} className={`p-4 text-center flex flex-col items-center justify-center h-32 ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black' : 'rounded-lg'} ${ach.unlocked ? 'bg-yellow-400/20 border-yellow-500' : 'bg-[var(--color-secondary)]/30 opacity-60'}`}>
                                        <p className="text-4xl mb-2 grayscale-0">{ach.icon}</p>
                                        <p className="font-bold text-xs leading-tight">{ach.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Marketplace */}
                        <div>
                            <h3 className="text-2xl font-black text-[var(--color-primary)] uppercase tracking-wider mb-4">🛍️ Rewards Marketplace</h3>
                             <div className={`p-4 bg-[var(--color-secondary)]/20 ${design === DesignStyle.NEUBRUTALISM ? 'border-4 border-black' : 'rounded-xl border border-[var(--color-foreground)]/10'}`}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {marketplaceItems.map(item => (
                                        <div key={item.id} className={`flex flex-col p-4 bg-[var(--color-background)] ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black shadow-[4px_4px_0_black]' : 'rounded-lg shadow-sm border border-[var(--color-foreground)]/10'}`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-3xl">{item.icon}</span>
                                                <span className="font-bold text-xs bg-[var(--color-secondary)] px-2 py-1 rounded-full border border-[var(--color-foreground)]/20">{item.cost} pts</span>
                                            </div>
                                            <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                                            <p className="text-xs text-[var(--color-foreground)]/70 mb-3">{item.desc}</p>
                                            <BrutalistButton 
                                                disabled={userProfile.points < item.cost} 
                                                onClick={() => handleRedeem(item)}
                                                className="mt-auto !text-xs !py-2"
                                            >
                                                {userProfile.points < item.cost ? 'Need more pts' : 'Redeem'}
                                            </BrutalistButton>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};