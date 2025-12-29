
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';

// --- Icons ---
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>;
const StopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><rect x="9" y="9" width="6" height="6"></rect></svg>;
const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>;
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2v-5H3v5h2M3 12V6c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v6H3z"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/></svg>;
const GamepadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="2"></rect></svg>;
const GridIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const TypeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>;
const SmileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const CalculatorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;

// --- Types ---
type GameType = 'reflex' | 'trivia' | 'memory' | 'scramble' | 'emoji' | 'simon' | 'fare' | 'odd' | null;

interface GameProps {
    onComplete: (score: number) => void;
    onExit: () => void;
}

// --- SUB-COMPONENT: Stop the Bus (Reflex Game) ---
const ReflexGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [gameState, setGameState] = useState<'ready' | 'playing' | 'stopped'>('ready');
    const [position, setPosition] = useState(0); // 0 to 100
    const [direction, setDirection] = useState(1); // 1 or -1
    const [speed, setSpeed] = useState(1.5);
    const [round, setRound] = useState(1);
    const [totalScore, setTotalScore] = useState(0);
    const requestRef = useRef<number | null>(null);
    
    // Target zone is always center (40-60)
    const targetStart = 40;
    const targetEnd = 60;

    const animate = useCallback(() => {
        setPosition(prev => {
            let next = prev + speed * direction;
            if (next >= 100 || next <= 0) {
                setDirection(d => -d);
                next = Math.max(0, Math.min(100, next));
            }
            return next;
        });
        requestRef.current = requestAnimationFrame(animate);
    }, [speed, direction]);

    useEffect(() => {
        if (gameState === 'playing') {
            requestRef.current = requestAnimationFrame(animate);
        }
        return () => {
            if (requestRef.current !== null) {
                cancelAnimationFrame(requestRef.current);
            }
        };
    }, [gameState, animate]);

    const handleStart = () => {
        setGameState('playing');
        setPosition(0);
        setDirection(1);
        setSpeed(1.5 + (round * 0.5)); // Increase speed each round
    };

    const handleStop = () => {
        if (requestRef.current !== null) {
            cancelAnimationFrame(requestRef.current);
        }
        setGameState('stopped');
        
        let points = 0;
        if (position >= targetStart && position <= targetEnd) {
            // Perfect hit
            const centerDist = Math.abs(position - 50);
            points = 50 - Math.floor(centerDist) * 2; // Max 50, decreases as you get further from exact center
        } else if (position >= targetStart - 10 && position <= targetEnd + 10) {
            points = 10; // Near miss
        }

        const newScore = totalScore + points;
        setTotalScore(newScore);

        setTimeout(() => {
            if (round < 3) {
                setRound(r => r + 1);
                setGameState('ready');
            } else {
                onComplete(newScore);
            }
        }, 2000);
    };

    const getTrackColor = () => {
        if (design === DesignStyle.CYBERPUNK) return 'bg-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)]';
        return 'bg-green-500';
    }

    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="mb-8">
                <h2 className="text-3xl font-black uppercase font-vt323 text-[var(--color-primary)]">Stop the Bus</h2>
                <p className="text-[var(--color-foreground)] opacity-70">Round {round} / 3 • Score: {totalScore}</p>
            </div>

            <div className="w-full max-w-md h-12 bg-[var(--color-secondary)]/30 rounded-full relative mb-12 border-2 border-[var(--color-foreground)]/20 overflow-hidden">
                {/* Target Zone */}
                <div 
                    className={`absolute top-0 bottom-0 ${getTrackColor()} opacity-30`}
                    style={{ left: `${targetStart}%`, width: `${targetEnd - targetStart}%` }}
                />
                <div className={`absolute top-0 bottom-0 ${getTrackColor()} w-1 left-1/2 -translate-x-1/2 opacity-80`} />

                {/* Bus Marker */}
                <div 
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center transition-transform duration-0 text-[var(--color-foreground)]"
                    style={{ left: `calc(${position}% - 16px)` }}
                >
                    <BusIcon />
                </div>
            </div>

            {gameState === 'ready' && (
                <BrutalistButton onClick={handleStart} className="!px-12 !py-6 !text-xl !rounded-full animate-bounce">
                    START ENGINE
                </BrutalistButton>
            )}

            {gameState === 'playing' && (
                <button 
                    onPointerDown={handleStop} // Faster response than click
                    className="w-32 h-32 rounded-full bg-red-600 text-white font-black text-2xl border-4 border-red-800 shadow-[0_4px_0_#991b1b] active:translate-y-1 active:shadow-none transition-all"
                >
                    BRAKE!
                </button>
            )}

            {gameState === 'stopped' && (
                <div className="animate-in zoom-in duration-300">
                    <h3 className="text-4xl font-black mb-2">
                        {position >= targetStart && position <= targetEnd ? 'PERFECT STOP!' : 'MISSED!'}
                    </h3>
                    <p className="text-xl font-bold opacity-70">Next round coming...</p>
                </div>
            )}
            
            <div className="mt-auto">
                <button onClick={onExit} className="text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
            </div>
        </div>
    );
};

// --- SUB-COMPONENT: Trivia Game ---
const TRIVIA_POOL = [
    { q: "What does 'BEST' stand for?", options: ["Bombay Electric Supply & Transport", "Best Efficient Service Transport", "Bombay Express State Transport", "Bharat Electric Supply Transit"], ans: 0 },
    { q: "Which is the oldest bus depot in Mumbai?", options: ["Dadar", "Colaba", "Worli", "Kurla"], ans: 1 },
    { q: "What color are the AC electric buses?", options: ["Green", "Red", "Blue", "Purple"], ans: 1 },
    { q: "Route A-115 connects Churchgate to?", options: ["Bandra", "Sion", "World Trade Centre", "Mantralaya"], ans: 2 },
    { q: "What is the minimum bus fare for non-AC?", options: ["₹5", "₹6", "₹10", "₹8"], ans: 0 },
    { q: "The first train in India ran between?", options: ["Mumbai to Pune", "Mumbai to Thane", "Delhi to Agra", "Chennai to Bangalore"], ans: 1 },
    { q: "Which station is a UNESCO World Heritage Site?", options: ["Churchgate", "Dadar", "CSMT", "Bandra"], ans: 2 },
    { q: "What is the name of the Mumbai Metro Line 1?", options: ["Blue Line", "Versova-Andheri-Ghatkopar", "Red Line", "Aqua Line"], ans: 1 },
    { q: "Which year did BEST buses start?", options: ["1905", "1926", "1947", "1890"], ans: 1 },
    { q: "The Bandra-Worli Sea Link connects?", options: ["Bandra to Worli", "Bandra to Andheri", "Worli to Nariman Point", "Dadar to Mahim"], ans: 0 },
    { q: "What is the local slang for a fast train?", options: ["Bullet", "Fast", "Jald", "Gallop"], ans: 1 },
    { q: "Double decker buses were introduced in?", options: ["1937", "1950", "1920", "1965"], ans: 0 },
    { q: "The 'Chalo' app allows you to?", options: ["Buy food", "Track buses", "Book flights", "Rent cars"], ans: 1 },
    { q: "Approximate daily ridership of Mumbai Local?", options: ["1 Million", "3 Million", "7.5 Million", "12 Million"], ans: 2 },
    { q: "Which is NOT a railway line in Mumbai?", options: ["Western", "Central", "Harbour", "Northern"], ans: 3 },
    { q: "Which bus route is known as the 'Ladies Special'?", options: ["A-115", "C-51", "Special 8", "LTD 3"], ans: 2 },
    { q: "What is the lifeline of Mumbai?", options: ["BEST Bus", "Mumbai Metro", "Local Train", "Taxis"], ans: 2 },
    { q: "First AC local train started on which line?", options: ["Central", "Harbour", "Western", "Trans-Harbour"], ans: 2 },
    { q: "Where is the headquarters of Western Railway?", options: ["CSMT", "Dadar", "Churchgate", "Bandra"], ans: 2 },
    { q: "What is the code for Chhatrapati Shivaji Maharaj Terminus?", options: ["CST", "CSMT", "BVT", "DR"], ans: 1 },
    { q: "What color is the indicator for a Fast Train?", options: ["Yellow", "Red", "Green", "Blue"], ans: 1 },
    { q: "Which pass allows unlimited travel on BEST?", options: ["Super Saver", "Mumbai One", "City Pass", "Mega Pass"], ans: 0 },
    { q: "The monorail connects Chembur to?", options: ["Wadala", "Jacob Circle", "Vashi", "Ghatkopar"], ans: 1 },
    { q: "When is 'Sunday Mega Block' usually?", options: ["10am - 4pm", "12pm - 6pm", "8am - 2pm", "No fixed time"], ans: 0 },
    { q: "How many passengers can a double decker carry?", options: ["50", "72", "90", "100"], ans: 1 },
    { q: "What does 'LTD' stand for in bus routes?", options: ["Local Transport Dept", "Limited Stop", "Long Travel Dist", "Light Traffic Drive"], ans: 1 },
    { q: "Which app is used for Metro tickets?", options: ["M-Indicator", "Mumbai 1", "Chalo", "UTS"], ans: 1 },
    { q: "Which station connects Harbour and Central lines?", options: ["Kurla", "Dadar", "Sion", "Byculla"], ans: 0 },
    { q: "The 'UTS' app is for?", options: ["Bus Tickets", "Unreserved Train Tickets", "Utility Services", "Taxi Booking"], ans: 1 },
    { q: "What is the fine for ticketless travel in trains?", options: ["₹100", "₹260 + Fare", "₹500", "₹1000"], ans: 1 },
    { q: "Which bus service operates at night?", options: ["Night Owl", "Midnight Express", "None", "Regular routes"], ans: 3 },
    { q: "What is the full form of MMRDA?", options: ["Mumbai Metropolitan Region Development Authority", "Mumbai Metro Rail Development Agency", "Maharashtra Main Road Dept Auth", "None of above"], ans: 0 },
    { q: "Where does the Mumbai Monorail end?", options: ["Mahalaxmi", "Jacob Circle", "Byculla", "Dadar"], ans: 1 },
    { q: "Which station is known as 'Queen of Suburbs'?", options: ["Bandra", "Andheri", "Juhu", "Borivali"], ans: 0 },
    { q: "Total number of BEST Bus Depots?", options: ["15", "27", "45", "32"], ans: 1 },
    { q: "The Coastal Road Project connects?", options: ["Kandivali to Nariman Point", "Bandra to Worli", "Thane to Vashi", "Colaba to Sion"], ans: 0 }
];

const TriviaGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [questions, setQuestions] = useState<{q: string, options: string[], ans: number}[]>([]);
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        // Randomly select 5 questions fresh every time the component mounts
        const shuffled = [...TRIVIA_POOL].sort(() => 0.5 - Math.random());
        setQuestions(shuffled.slice(0, 5));
    }, []);

    const handleSelect = (idx: number) => {
        if (selectedOpt !== null) return; // Prevent multiple clicks
        setSelectedOpt(idx);
        setShowResult(true);

        const isCorrect = idx === questions[currentQ].ans;
        if (isCorrect) setScore(s => s + 10);

        setTimeout(() => {
            if (currentQ < questions.length - 1) {
                setCurrentQ(c => c + 1);
                setSelectedOpt(null);
                setShowResult(false);
            } else {
                onComplete(isCorrect ? score + 10 : score);
            }
        }, 1500);
    };

    const getOptionClass = (idx: number) => {
        const base = "w-full p-4 rounded-xl border-2 font-bold text-left transition-all relative overflow-hidden";
        if (selectedOpt === null) {
            // Default state
            if (design === DesignStyle.NEUBRUTALISM) return `${base} bg-[var(--color-background)] border-black hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]`;
            return `${base} bg-[var(--color-secondary)]/20 border-transparent hover:border-[var(--color-primary)] hover:bg-[var(--color-secondary)]/40`;
        }

        if (idx === questions[currentQ].ans) {
            // Correct answer
            return `${base} bg-green-500 text-white border-green-600 shadow-[0_0_15px_limegreen]`;
        }

        if (selectedOpt === idx) {
            // Wrong selection
            return `${base} bg-red-500 text-white border-red-600`;
        }

        return `${base} opacity-50 border-transparent`;
    };

    if (questions.length === 0) return <div>Loading questions...</div>;

    return (
        <div className="flex flex-col h-full p-6 max-w-lg mx-auto">
            <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-bold uppercase tracking-wider opacity-60">Q {currentQ + 1}/{questions.length}</span>
                <span className="text-xl font-black text-[var(--color-primary)]">{score} pts</span>
            </div>

            <div className="flex-grow flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-black mb-8 leading-tight">{questions[currentQ].q}</h3>
                
                <div className="space-y-3">
                    {questions[currentQ].options.map((opt, idx) => (
                        <button key={idx} onClick={() => handleSelect(idx)} className={getOptionClass(idx)}>
                            {opt}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="mt-8 text-center">
                <button onClick={onExit} className="text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Quiz</button>
            </div>
        </div>
    );
};

// --- SUB-COMPONENT: Memory Match Game ---
const ICONS = ['🚌', '🚆', '🎫', '📍', '🕒', '🛡️', '☕', '₹'];

interface Card {
    id: number;
    icon: string;
    isFlipped: boolean;
    isMatched: boolean;
}

const MemoryGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [cards, setCards] = useState<Card[]>([]);
    const [moves, setMoves] = useState(0);
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [isLock, setIsLock] = useState(false);

    useEffect(() => {
        const duplicated = [...ICONS, ...ICONS];
        const shuffled = duplicated.sort(() => Math.random() - 0.5)
            .map((icon, index) => ({
                id: index,
                icon,
                isFlipped: false,
                isMatched: false
            }));
        setCards(shuffled);
    }, []);

    const handleCardClick = (index: number) => {
        if (isLock || cards[index].isFlipped || cards[index].isMatched) return;

        // Flip card
        const newCards = [...cards];
        newCards[index].isFlipped = true;
        setCards(newCards);
        
        const newFlipped = [...flippedIndices, index];
        setFlippedIndices(newFlipped);

        if (newFlipped.length === 2) {
            setIsLock(true);
            setMoves(m => m + 1);
            
            const firstIdx = newFlipped[0];
            const secondIdx = newFlipped[1];

            if (newCards[firstIdx].icon === newCards[secondIdx].icon) {
                // Match
                setTimeout(() => {
                    const matchedCards = [...newCards];
                    matchedCards[firstIdx].isMatched = true;
                    matchedCards[secondIdx].isMatched = true;
                    setCards(matchedCards);
                    setFlippedIndices([]);
                    setIsLock(false);

                    if (matchedCards.every(c => c.isMatched)) {
                        setTimeout(() => onComplete(Math.max(100 - moves * 5, 10)), 500);
                    }
                }, 500);
            } else {
                // No Match
                setTimeout(() => {
                    const resetCards = [...newCards];
                    resetCards[firstIdx].isFlipped = false;
                    resetCards[secondIdx].isFlipped = false;
                    setCards(resetCards);
                    setFlippedIndices([]);
                    setIsLock(false);
                }, 1000);
            }
        }
    };

    return (
        <div className="flex flex-col h-full p-6 max-w-lg mx-auto">
            <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-black text-[var(--color-primary)]">MEMORY</span>
                <span className="text-sm font-bold opacity-60">Moves: {moves}</span>
            </div>

            <div className={`grid grid-cols-4 gap-3 md:gap-4 aspect-square ${isLock ? 'pointer-events-none' : ''}`}>
                {cards.map((card, idx) => (
                    <button
                        key={card.id}
                        onClick={() => handleCardClick(idx)}
                        className={`
                            rounded-xl flex items-center justify-center text-3xl transition-all duration-300 transform perspective-1000
                            ${card.isFlipped || card.isMatched 
                                ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rotate-y-180 scale-100' 
                                : 'bg-[var(--color-secondary)]/30 hover:bg-[var(--color-secondary)]/50 text-transparent scale-95'
                            }
                            ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black' : ''}
                        `}
                    >
                        <span className={`transition-opacity duration-300 ${card.isFlipped || card.isMatched ? 'opacity-100' : 'opacity-0'}`}>
                            {card.icon}
                        </span>
                    </button>
                ))}
            </div>

            <div className="mt-auto text-center">
                <button onClick={onExit} className="text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
            </div>
        </div>
    );
};

// --- SUB-COMPONENT: Word Scramble Game ---
const WORD_POOL = [
    "TRAFFIC", "SIGNAL", "DRIVER", "TICKET", "MUMBAI", "JOURNEY", "STATION", "BRIDGE", 
    "EXPRESS", "METRO", "LOCAL", "DADAR", "BANDRA", "CHALO", "BEST", "COLABA", 
    "KURLA", "VASHI", "THANE", "VIRAR", "BORIVALI", "SION", "MAHIM", "PAREL"
];

const ScrambleGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [words, setWords] = useState<string[]>([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [scrambled, setScrambled] = useState('');
    const [input, setInput] = useState('');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [gameOver, setGameOver] = useState(false);

    useEffect(() => {
        const shuffled = [...WORD_POOL].sort(() => Math.random() - 0.5).slice(0, 10);
        setWords(shuffled);
        setScrambled(scrambleWord(shuffled[0]));
    }, []);

    useEffect(() => {
        if (gameOver) return;
        const timer = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) {
                    clearInterval(timer);
                    setGameOver(true);
                    return 0;
                }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [gameOver]);

    const scrambleWord = (word: string) => {
        return word.split('').sort(() => Math.random() - 0.5).join('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.toUpperCase() === words[currentIdx]) {
            const newScore = score + 10 + Math.ceil(timeLeft / 10);
            setScore(newScore);
            setInput('');
            
            if (currentIdx < words.length - 1) {
                const nextIdx = currentIdx + 1;
                setCurrentIdx(nextIdx);
                setScrambled(scrambleWord(words[nextIdx]));
            } else {
                setGameOver(true);
            }
        } else {
            // Shake effect logic could go here
            setInput('');
        }
    };

    useEffect(() => {
        if (gameOver) {
            setTimeout(() => onComplete(score), 2000);
        }
    }, [gameOver, score, onComplete]);

    return (
        <div className="flex flex-col h-full p-6 max-w-md mx-auto items-center justify-center text-center">
            {gameOver ? (
                <div className="animate-in zoom-in">
                    <h2 className="text-4xl font-black mb-2">TIME'S UP!</h2>
                    <p className="text-2xl">Final Score: {score}</p>
                </div>
            ) : (
                <>
                    <div className="flex justify-between w-full mb-8 font-bold opacity-60">
                        <span>Time: {timeLeft}s</span>
                        <span>Score: {score}</span>
                    </div>

                    <div className="mb-8">
                        <p className="text-sm font-bold uppercase tracking-wider mb-2 text-[var(--color-primary)]">Unscramble This</p>
                        <h2 className="text-5xl font-black font-mono tracking-widest">{scrambled}</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full">
                        <input 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className={`w-full p-4 text-center text-2xl font-bold uppercase outline-none mb-4 ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black' : 'bg-[var(--color-secondary)]/20 rounded-xl border-2 border-transparent focus:border-[var(--color-primary)]'}`}
                            placeholder="Type here..."
                            autoFocus
                        />
                        <BrutalistButton type="submit" className="w-full">Submit</BrutalistButton>
                    </form>
                    
                    <button onClick={onExit} className="mt-8 text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
                </>
            )}
        </div>
    );
};

// --- SUB-COMPONENT: Emoji Express Game ---
const EMOJI_PUZZLES = [
    { emojis: "🪜", answer: "Dadar" },
    { emojis: "⛪🚪", answer: "Churchgate" },
    { emojis: "🧥💚", answer: "Cotton Green" },
    { emojis: "🦁", answer: "Sion" },
    { emojis: "⚓🏙️", answer: "Navy Nagar" },
    { emojis: "🛤️🤴", answer: "Kings Circle" },
    { emojis: "🧖‍♂️✝️", answer: "Santacruz" },
    { emojis: "🌊🔗", answer: "Sea Link" },
    { emojis: "👸💍", answer: "Marine Drive" },
    { emojis: "🏟️", answer: "Stadium" },
    { emojis: "🍬🏞️", answer: "Kandivali" },
    { emojis: "🍚🌾", answer: "Charni Road" },
    { emojis: "🕯️💡", answer: "Mahalaxmi" },
    { emojis: "🥥🏖️", answer: "Juhu" }
];

const EmojiGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [puzzles, setPuzzles] = useState<typeof EMOJI_PUZZLES>([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [input, setInput] = useState('');
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState<string | null>(null);

    useEffect(() => {
        const shuffled = [...EMOJI_PUZZLES].sort(() => Math.random() - 0.5).slice(0, 5);
        setPuzzles(shuffled);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Basic check, could be fuzzy
        const correctAnswer = puzzles[currentIdx].answer.toLowerCase();
        const userAnswer = input.toLowerCase().trim();
        
        if (userAnswer === correctAnswer || correctAnswer.includes(userAnswer)) {
            setScore(s => s + 20);
            setFeedback("Correct!");
            setTimeout(() => nextQuestion(), 1000);
        } else {
            setFeedback(`Wrong! It was ${puzzles[currentIdx].answer}`);
            setTimeout(() => nextQuestion(), 2000);
        }
    };

    const nextQuestion = () => {
        setFeedback(null);
        setInput('');
        if (currentIdx < puzzles.length - 1) {
            setCurrentIdx(c => c + 1);
        } else {
            onComplete(score);
        }
    };

    if (puzzles.length === 0) return <div>Loading...</div>;

    return (
        <div className="flex flex-col h-full p-6 max-w-md mx-auto items-center justify-center text-center">
            <div className="flex justify-between w-full mb-8 font-bold opacity-60">
                <span>Puzzle {currentIdx + 1}/5</span>
                <span>Score: {score}</span>
            </div>

            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-wider mb-2 text-[var(--color-primary)]">Guess the Station/Place</p>
                <div className="text-6xl mb-4">{puzzles[currentIdx].emojis}</div>
            </div>

            <form onSubmit={handleSubmit} className="w-full">
                <input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className={`w-full p-4 text-center text-xl font-bold outline-none mb-4 ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black' : 'bg-[var(--color-secondary)]/20 rounded-xl border-2 border-transparent focus:border-[var(--color-primary)]'}`}
                    placeholder="Type name..."
                    autoFocus
                />
                <BrutalistButton type="submit" className="w-full" disabled={!!feedback}>Submit</BrutalistButton>
            </form>

            {feedback && (
                <div className={`mt-4 text-xl font-black ${feedback === "Correct!" ? "text-green-500" : "text-red-500"}`}>
                    {feedback}
                </div>
            )}
            
            <button onClick={onExit} className="mt-8 text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
        </div>
    );
};

// --- SUB-COMPONENT: Conductor Says (Simon Says) ---
const COLORS = ['red', 'yellow', 'blue', 'green'];

const ConductorSaysGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const { design } = useDesign();
    const [sequence, setSequence] = useState<string[]>([]);
    const [userSequence, setUserSequence] = useState<string[]>([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [flashColor, setFlashColor] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState("Watch the signals!");

    const playSequence = async (seq: string[]) => {
        setIsPlaying(true);
        setMessage("Watch...");
        for (let i = 0; i < seq.length; i++) {
            await new Promise(r => setTimeout(r, 500));
            setFlashColor(seq[i]);
            // Play sound here if possible
            await new Promise(r => setTimeout(r, 500));
            setFlashColor(null);
        }
        setIsPlaying(false);
        setMessage("Your turn!");
    };

    const startRound = () => {
        const nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        const newSeq = [...sequence, nextColor];
        setSequence(newSeq);
        setUserSequence([]);
        setTimeout(() => playSequence(newSeq), 1000);
    };

    useEffect(() => {
        startRound();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleColorClick = (color: string) => {
        if (isPlaying) return;

        // Visual feedback
        setFlashColor(color);
        setTimeout(() => setFlashColor(null), 200);

        const newUserSeq = [...userSequence, color];
        setUserSequence(newUserSeq);

        // Check correctness
        const currentIndex = newUserSeq.length - 1;
        if (newUserSeq[currentIndex] !== sequence[currentIndex]) {
            setMessage("Wrong Signal! Game Over.");
            setTimeout(() => onComplete(score), 1500);
            return;
        }

        if (newUserSeq.length === sequence.length) {
            setScore(s => s + 10);
            setMessage("Good!");
            setTimeout(startRound, 1000);
        }
    };

    return (
        <div className="flex flex-col h-full p-6 max-w-md mx-auto items-center justify-center text-center">
            <h2 className="text-3xl font-black mb-2 uppercase font-vt323">Conductor Says</h2>
            <p className="font-bold mb-8 opacity-70">{message}</p>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-[300px] aspect-square mb-8">
                {COLORS.map(color => (
                    <button
                        key={color}
                        onClick={() => handleColorClick(color)}
                        className={`rounded-xl transition-all duration-100 border-4 border-black/10
                            ${color === 'red' ? 'bg-red-500' : ''}
                            ${color === 'yellow' ? 'bg-yellow-400' : ''}
                            ${color === 'blue' ? 'bg-blue-500' : ''}
                            ${color === 'green' ? 'bg-green-500' : ''}
                            ${flashColor === color ? 'brightness-150 scale-105 shadow-[0_0_30px_currentColor]' : 'opacity-80'}
                        `}
                    />
                ))}
            </div>
            
            <div className="text-xl font-black">Score: {score}</div>
            <button onClick={onExit} className="mt-8 text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
        </div>
    )
}

// --- SUB-COMPONENT: Fare Math Game ---
const FareMathGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const [problem, setProblem] = useState({ fare: 0, paid: 0, ans: 0, options: [0,0,0,0] });
    const [score, setScore] = useState(0);
    const [round, setRound] = useState(1);
    const [feedback, setFeedback] = useState<string | null>(null);

    const generateProblem = () => {
        const fare = Math.floor(Math.random() * 40) + 5; // 5 to 45
        const notes = [10, 20, 50, 100, 200, 500];
        const paid = notes.filter(n => n > fare).sort((a,b) => a-b)[Math.floor(Math.random() * 2)] || 500;
        const ans = paid - fare;
        
        const opts = new Set([ans]);
        while(opts.size < 4) {
            let fake = ans + Math.floor(Math.random() * 10) - 5;
            if (fake > 0 && fake !== ans) opts.add(fake);
        }
        
        setProblem({
            fare, 
            paid, 
            ans,
            options: Array.from(opts).sort(() => Math.random() - 0.5)
        });
    };

    useEffect(() => {
        generateProblem();
    }, []);

    const handleAnswer = (val: number) => {
        if (feedback) return;
        
        if (val === problem.ans) {
            setFeedback("CORRECT!");
            setScore(s => s + 10);
            setTimeout(() => {
                setFeedback(null);
                if (round < 5) {
                    setRound(r => r + 1);
                    generateProblem();
                } else {
                    onComplete(score + 10);
                }
            }, 800);
        } else {
            setFeedback(`WRONG! Change is ₹${problem.ans}`);
            setTimeout(() => {
                onComplete(score);
            }, 1500);
        }
    };

    return (
        <div className="flex flex-col h-full p-6 max-w-md mx-auto items-center justify-center text-center">
            <h2 className="text-3xl font-black mb-6 uppercase font-vt323">Ticket Tycoon</h2>
            <div className="flex justify-between w-full mb-8 font-bold opacity-60">
                <span>Round {round}/5</span>
                <span>Score: {score}</span>
            </div>

            <div className="bg-[var(--color-secondary)]/20 p-6 rounded-2xl w-full mb-8 border-2 border-[var(--color-foreground)]/10">
                <div className="mb-4">
                    <p className="text-sm font-bold uppercase tracking-widest opacity-60">Ticket Fare</p>
                    <p className="text-4xl font-black text-red-500">₹{problem.fare}</p>
                </div>
                <div>
                    <p className="text-sm font-bold uppercase tracking-widest opacity-60">Passenger Paid</p>
                    <p className="text-4xl font-black text-green-500">₹{problem.paid}</p>
                </div>
            </div>

            <p className="font-bold mb-4">Calculate Change:</p>
            <div className="grid grid-cols-2 gap-4 w-full">
                {problem.options.map((opt, i) => (
                    <button 
                        key={i} 
                        onClick={() => handleAnswer(opt)}
                        className="p-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-foreground)] hover:bg-[var(--color-primary)] hover:text-white transition-colors text-xl font-black shadow-sm"
                    >
                        ₹{opt}
                    </button>
                ))}
            </div>

            {feedback && <div className="mt-6 text-2xl font-black animate-bounce">{feedback}</div>}
            
            <button onClick={onExit} className="mt-auto text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
        </div>
    );
};

// --- SUB-COMPONENT: Odd One Out Game ---
const ODD_SETS = [
    { type: 'transport', items: ['🚌', '🚌', '🚌', '🚆'], correct: 3 },
    { type: 'weather', items: ['☀️', '☀️', '🌧️', '☀️'], correct: 2 },
    { type: 'ticket', items: ['🎫', '💳', '🎫', '🎫'], correct: 1 },
    { type: 'objects', items: ['🎒', '🎒', '🕶️', '🎒'], correct: 2 },
    { type: 'vehicles', items: ['🚗', '🚕', '🚕', '🚕'], correct: 0 },
];

const OddOneOutGame: React.FC<GameProps> = ({ onComplete, onExit }) => {
    const [round, setRound] = useState(0);
    const [score, setScore] = useState(0);
    const [currentSet, setCurrentSet] = useState<{items: string[], correct: number} | null>(null);

    useEffect(() => {
        loadRound(0);
    }, []);

    const loadRound = (r: number) => {
        if (r >= ODD_SETS.length) {
            onComplete(score);
            return;
        }
        // Shuffle items but track correct one
        const originalSet = ODD_SETS[r];
        const correctItem = originalSet.items[originalSet.correct];
        const shuffledItems = [...originalSet.items].sort(() => Math.random() - 0.5);
        const newCorrectIndex = shuffledItems.indexOf(correctItem);
        
        setCurrentSet({ items: shuffledItems, correct: newCorrectIndex });
    };

    const handleSelect = (idx: number) => {
        if (!currentSet) return;
        if (idx === currentSet.correct) {
            setScore(s => s + 10);
            const nextRound = round + 1;
            setRound(nextRound);
            if (nextRound < ODD_SETS.length) {
                loadRound(nextRound);
            } else {
                onComplete(score + 10);
            }
        } else {
            // Wrong answer ends game or penalizes? Lets just end for arcade feel
            onComplete(score);
        }
    };

    if (!currentSet) return <div>Loading...</div>;

    return (
        <div className="flex flex-col h-full p-6 max-w-md mx-auto items-center justify-center text-center">
            <h2 className="text-3xl font-black mb-6 uppercase font-vt323">Spot the Odd One</h2>
            <div className="flex justify-between w-full mb-8 font-bold opacity-60">
                <span>Round {round + 1}/{ODD_SETS.length}</span>
                <span>Score: {score}</span>
            </div>

            <div className="grid grid-cols-2 gap-6 w-full aspect-square">
                {currentSet.items.map((item, i) => (
                    <button 
                        key={i} 
                        onClick={() => handleSelect(i)}
                        className="bg-[var(--color-secondary)]/20 rounded-2xl flex items-center justify-center text-6xl hover:bg-[var(--color-secondary)]/40 transition-colors border-2 border-[var(--color-foreground)]/10 shadow-sm"
                    >
                        {item}
                    </button>
                ))}
            </div>
            
            <button onClick={onExit} className="mt-auto text-sm font-bold opacity-50 hover:opacity-100 uppercase tracking-widest">Quit Game</button>
        </div>
    );
};


// --- MAIN COMPONENT ---
export const GamesHub: React.FC = () => {
    const { design } = useDesign();
    const [activeGame, setActiveGame] = useState<GameType>(null);
    const [lastScore, setLastScore] = useState<number | null>(null);

    const handleGameComplete = (score: number) => {
        setLastScore(score);
        setActiveGame(null);
    };

    const getCardStyle = () => {
        const base = "relative p-6 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 min-h-[180px] flex flex-col justify-between";
        switch(design) {
            case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[6px_6px_0px_var(--color-foreground)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_var(--color-foreground)]`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)] hover:bg-[var(--color-primary)]/10`;
            default: return `${base} bg-[var(--color-secondary)]/20 hover:bg-[var(--color-secondary)]/30 border border-[var(--color-foreground)]/5 shadow-sm hover:shadow-md`;
        }
    };

    // --- RENDER ACTIVE GAME ---
    if (activeGame) {
        return (
            <div className="fixed inset-0 z-[5000] bg-[var(--color-background)] flex flex-col animate-in fade-in zoom-in duration-300">
                <div className="absolute top-4 right-4 z-50">
                    <button onClick={() => setActiveGame(null)} className="p-2 bg-black/10 rounded-full hover:bg-red-500 hover:text-white transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                
                {activeGame === 'reflex' && <ReflexGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'trivia' && <TriviaGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'memory' && <MemoryGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'scramble' && <ScrambleGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'emoji' && <EmojiGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'simon' && <ConductorSaysGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'fare' && <FareMathGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
                {activeGame === 'odd' && <OddOneOutGame onComplete={handleGameComplete} onExit={() => setActiveGame(null)} />}
            </div>
        );
    }

    // --- RENDER DASHBOARD ---
    return (
        <div className="flex-grow overflow-y-auto p-4 md:p-6 bg-[var(--color-background)]">
            <div className="max-w-5xl mx-auto">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-5xl font-black font-vt323 uppercase tracking-tighter text-[var(--color-foreground)] mb-2">Arcade</h1>
                        <p className="text-[var(--color-foreground)]/70">Play mini-games to earn Chalo Points.</p>
                    </div>
                    {lastScore !== null && (
                        <div className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold border-2 border-black animate-bounce shadow-[4px_4px_0px_black]">
                            Last Run: +{lastScore} PTS 🏆
                        </div>
                    )}
                </div>

                {/* Featured Section (Daily Challenge) */}
                <div className={`mb-10 p-6 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 ${design === DesignStyle.CYBERPUNK ? 'bg-black border border-[var(--color-primary)]' : 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-text-on-primary)]'}`}>
                    <div className="p-4 bg-white/20 rounded-full backdrop-blur-md">
                        <GamepadIcon />
                    </div>
                    <div className="text-center md:text-left z-10">
                        <h3 className="text-2xl font-black uppercase mb-1">Daily Challenge</h3>
                        <p className="opacity-90 text-sm font-medium mb-4">Score 100+ in "Stop the Bus" to unlock a 2x Multiplier!</p>
                        <BrutalistButton onClick={() => setActiveGame('reflex')} className="!bg-white !text-black !border-none !py-2 !px-6 shadow-lg">
                            Play Now
                        </BrutalistButton>
                    </div>
                    {/* Decorative bg elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                    
                    {/* Game 1: Stop the Bus */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('reflex')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <StopIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <BusIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Stop the Bus</h3>
                            <p className="text-sm opacity-70 font-medium">Test your reflexes! Hit the brakes at the perfect moment.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 2: Trivia */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('trivia')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <BrainIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <BrainIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Transit Trivia</h3>
                            <p className="text-sm opacity-70 font-medium">How well do you know Mumbai? Quiz yourself.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 3: Memory Match */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('memory')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <GridIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <GridIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Memory Match</h3>
                            <p className="text-sm opacity-70 font-medium">Find matching transit icons. Train your brain.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 4: Word Scramble */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('scramble')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <TypeIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <TypeIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Word Scramble</h3>
                            <p className="text-sm opacity-70 font-medium">Unscramble transit words against the clock!</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 5: Emoji Express */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('emoji')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <SmileIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center text-black mb-4 shadow-md">
                                <span className="text-2xl">😎</span>
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Emoji Express</h3>
                            <p className="text-sm opacity-70 font-medium">Guess the station from the emojis.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 6: Conductor Says */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('simon')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <BellIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <BellIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Conductor Says</h3>
                            <p className="text-sm opacity-70 font-medium">Follow the sequence of signals.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 7: Ticket Tycoon */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('fare')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <CalculatorIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <CalculatorIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Ticket Tycoon</h3>
                            <p className="text-sm opacity-70 font-medium">Calculate passenger change quickly!</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                    {/* Game 8: Odd One Out */}
                    <div className={getCardStyle()} onClick={() => setActiveGame('odd')}>
                        <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transform group-hover:scale-125 transition-all">
                            <EyeIcon />
                        </div>
                        <div>
                            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white mb-4 shadow-md">
                                <EyeIcon />
                            </div>
                            <h3 className="text-2xl font-black uppercase leading-none mb-2">Odd One Out</h3>
                            <p className="text-sm opacity-70 font-medium">Spot the icon that doesn't belong.</p>
                        </div>
                        <div className="mt-4 flex items-center text-sm font-bold text-[var(--color-primary)]">
                            <PlayIcon /> <span className="ml-1">PLAY</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
