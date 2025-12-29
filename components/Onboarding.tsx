import React, { useState, useEffect } from 'react';
import { BrutalistButton } from './BrutalistButton';

interface OnboardingProps {
    onComplete: () => void;
}

const slides = [
    {
        title: "Mumbai's Lifeline, Reimagined",
        subtitle: "CHALO - AMIT",
        description: "Experience the city's transit network through a world-class interface designed for speed, clarity, and style.",
        icon: "🚍",
        color: "from-blue-600 to-indigo-900",
        accent: "bg-blue-400"
    },
    {
        title: "Intelligence at every Stop",
        subtitle: "POWERED BY GOOGLE GEMINI",
        description: "From hyper-accurate journey planning to smart community chat replies, our AI is your ultimate local guide.",
        icon: "🤖",
        color: "from-purple-600 to-fuchsia-900",
        accent: "bg-purple-400"
    },
    {
        title: "Navigate the Future",
        subtitle: "SNAP & KNOW AR",
        description: "Identify any bus stop instantly with your camera and follow 3D wayfinding arrows directly to your boarding point.",
        icon: "✨",
        color: "from-orange-500 to-red-800",
        accent: "bg-orange-400"
    }
];

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setIsTransitioning(true);
            setTimeout(() => {
                setCurrentSlide(currentSlide + 1);
                setIsTransitioning(false);
            }, 400); // Matches transition duration
        } else {
            onComplete();
        }
    };

    return (
        <div className={`fixed inset-0 z-[8000] flex flex-col items-center justify-center p-4 transition-all duration-1000 bg-gradient-to-br ${slides[currentSlide].color}`}>
            
            {/* 1. Ambient Background Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-black/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </div>

            {/* 2. Progress Indicator */}
            <div className="absolute top-12 left-0 right-0 flex justify-center gap-3 px-8 z-10">
                {slides.map((_, i) => (
                    <div 
                        key={i} 
                        className={`h-1.5 rounded-full transition-all duration-500 ease-out ${i === currentSlide ? 'w-12 bg-white' : 'w-3 bg-white/30'}`} 
                    />
                ))}
            </div>

            {/* 3. Main Content Container */}
            <div className={`w-full max-w-lg transition-all duration-500 transform ${isTransitioning ? 'opacity-0 translate-y-8 scale-95' : 'opacity-100 translate-y-0 scale-100'}`}>
                
                {/* Visual Icon Section */}
                <div className="flex flex-col items-center mb-8">
                    <div className="text-9xl mb-6 drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)] animate-float select-none transition-transform hover:scale-110">
                        {slides[currentSlide].icon}
                    </div>
                    <div className="px-5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-inner">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/90">
                            {slides[currentSlide].subtitle}
                        </span>
                    </div>
                </div>

                {/* Glassmorphism Card */}
                <div className="bg-white/10 backdrop-blur-3xl border border-white/25 rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    {/* Decorative Corner Glow */}
                    <div className={`absolute top-0 right-0 w-40 h-40 ${slides[currentSlide].accent} opacity-20 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none`}></div>

                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter leading-[0.9] font-vt323 drop-shadow-sm">
                        {slides[currentSlide].title}
                    </h1>
                    
                    <p className="text-lg md:text-xl font-medium text-white/90 leading-relaxed mb-12">
                        {slides[currentSlide].description}
                    </p>
                    
                    <div className="flex flex-col gap-4 relative z-10">
                        <BrutalistButton 
                            onClick={handleNext} 
                            className="w-full !py-6 !text-2xl !bg-white !text-black !border-none shadow-[0_15px_35px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all font-black uppercase"
                        >
                            {currentSlide === slides.length - 1 ? "Start Journey" : "Continue"}
                        </BrutalistButton>

                        {currentSlide < slides.length - 1 && (
                            <button 
                                onClick={onComplete}
                                className="text-xs font-black text-white/40 hover:text-white uppercase tracking-[0.2em] transition-colors py-3"
                            >
                                Skip Onboarding
                            </button>
                        )}
                    </div>
                </div>
                
                {/* Minimal Footer */}
                <div className="mt-8 text-center opacity-30">
                    <p className="text-[9px] font-black uppercase tracking-[0.5em] text-white">
                        Designed in Mumbai • 2025
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-25px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};