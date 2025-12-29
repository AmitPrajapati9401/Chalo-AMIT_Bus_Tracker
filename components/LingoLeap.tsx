
import React, { useState } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

const VolumeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>;

const phrases = [
    { devanagari: "पुढे चला", marathi: "Pudhe chala", english: "Move forward", phonetic: "Poo-dhe Chuh-la" },
    { devanagari: "थांबा", marathi: "Thamba", english: "Stop", phonetic: "Thahm-ba" },
    { devanagari: "किती पैसे?", marathi: "Kiti paise?", english: "How much?", phonetic: "Kee-tee Pie-say" },
    { devanagari: "दादरला जाणार का?", marathi: "Dadar la janar ka?", english: "Will it go to Dadar?", phonetic: "Dadar la ja-nar ka" },
    { devanagari: "सुट्टे पैसे द्या", marathi: "Sutte paise dya", english: "Give change", phonetic: "Su-tay pie-say dya" },
    { devanagari: "खिडकी बंद करा", marathi: "Khidki band kara", english: "Close the window", phonetic: "Khid-kee band kara" },
    { devanagari: "मी इथे उतरणार आहे", marathi: "Mi ithe utarnar ahe", english: "I am getting off here", phonetic: "Me e-they u-tar-nar ah-hey" },
    { devanagari: "तिकीट द्या", marathi: "Ticket dya", english: "Give me a ticket", phonetic: "Ticket dya" },
    { devanagari: "साईड द्या", marathi: "Side dya", english: "Please give way", phonetic: "Side dya" },
    { devanagari: "गर्दी आहे", marathi: "Gardi ahe", english: "It is crowded", phonetic: "Gar-dee ah-hey" },
    { devanagari: "मीटरने चला", marathi: "Meter ne chala", english: "Go by meter (to Rickshaw)", phonetic: "Meter nay cha-la" },
    { devanagari: "आत या", marathi: "Aat ya", english: "Come inside", phonetic: "Aat ya" },
];

export const LingoLeap: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { design } = useDesign();
    const [index, setIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIndex((prev) => (prev + 1) % phrases.length);
        setIsFlipped(false);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIndex((prev) => (prev - 1 + phrases.length) % phrases.length);
        setIsFlipped(false);
    };

    const handleSpeak = (e: React.MouseEvent) => {
        e.stopPropagation();
        if ('speechSynthesis' in window) {
            // Try to construct a Marathi utterance first
            const utterance = new SpeechSynthesisUtterance(phrases[index].marathi);
            
            const voices = window.speechSynthesis.getVoices();
            // Try to find an Indian accent or Hindi/Marathi voice
            const indianVoice = voices.find(v => 
                v.lang.includes('hi-IN') || 
                v.lang.includes('mr-IN') || 
                v.name.includes('India') || 
                v.name.includes('Hindi')
            );
            
            if (indianVoice) utterance.voice = indianVoice;
            
            utterance.rate = 0.85; // Slightly slower for clarity
            utterance.pitch = 1;
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Text-to-speech not supported on this device.");
        }
    };

    return (
        <div className="p-6 flex flex-col items-center justify-center h-full bg-[var(--color-background)] overflow-hidden">
            <div className="w-full max-w-md mb-8 flex items-center justify-between">
                <BrutalistButton onClick={onBack} className="!px-3 !py-1 !text-sm">&larr; Back</BrutalistButton>
                <h1 className="text-2xl font-black font-vt323 text-[var(--color-primary)]">LINGO LEAP</h1>
            </div>

            <div className="w-full max-w-md relative group h-96 perspective-1000" onClick={() => setIsFlipped(!isFlipped)}>
                <div className={`relative w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`} style={{ transformStyle: 'preserve-3d' }}>
                    
                    {/* Front (Marathi + Devanagari) */}
                    <div className="absolute inset-0 backface-hidden bg-[var(--color-secondary)] border-4 border-[var(--color-foreground)] rounded-3xl flex flex-col items-center justify-center p-8 shadow-[8px_8px_0px_var(--color-foreground)]">
                        <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-foreground)]/60 mb-6">Marathi Phrase</p>
                        
                        <h2 className="text-6xl text-center text-[var(--color-foreground)] mb-4 font-jaini leading-tight font-normal">
                            {phrases[index].devanagari}
                        </h2>
                        <p className="text-2xl font-bold text-[var(--color-foreground)]/80 italic font-sans mb-6">
                            "{phrases[index].marathi}"
                        </p>

                        <button 
                            onClick={handleSpeak}
                            className="p-4 bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
                            title="Listen to pronunciation"
                        >
                            <VolumeIcon />
                        </button>
                        
                        <p className="mt-auto text-xs font-black uppercase tracking-widest text-[var(--color-primary)] animate-pulse">Tap card to see meaning</p>
                    </div>

                    {/* Back (English + Phonetic) */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-4 border-[var(--color-foreground)] rounded-3xl flex flex-col items-center justify-center p-8 shadow-[8px_8px_0px_var(--color-foreground)]">
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-6">Meaning</p>
                        
                        <h2 className="text-4xl font-black text-center mb-4 leading-tight font-sans">
                            {phrases[index].english}
                        </h2>
                        
                        <div className="bg-black/20 px-4 py-2 rounded-lg mt-2">
                            <p className="text-lg font-mono opacity-90">
                                🗣️ {phrases[index].phonetic}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 flex gap-4 w-full max-w-md">
                <BrutalistButton onClick={handlePrev} className="flex-1">Prev</BrutalistButton>
                <BrutalistButton onClick={handleNext} className="flex-[2] !bg-[var(--color-foreground)] !text-[var(--color-background)]">Next Phrase</BrutalistButton>
            </div>
            
            <div className="mt-4 text-center text-xs font-bold opacity-50 uppercase tracking-widest">
                {index + 1} / {phrases.length}
            </div>
        </div>
    );
};
