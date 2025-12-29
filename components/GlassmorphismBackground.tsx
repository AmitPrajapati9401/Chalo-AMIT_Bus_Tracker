
import React from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

export const GlassmorphismBackground: React.FC = () => {
    const { design } = useDesign();

    if (design !== DesignStyle.GLASSMORPHISM) return null;

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0a0a0f]">
            {/* Animated Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/30 blur-[120px] animate-blob-float"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/20 blur-[140px] animate-blob-float-delayed"></div>
            <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-pink-600/10 blur-[100px] animate-blob-pulse"></div>
            <div className="absolute bottom-[20%] left-[5%] w-[30%] h-[30%] rounded-full bg-indigo-600/20 blur-[110px] animate-blob-float"></div>

            <style>{`
                @keyframes blob-float {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                @keyframes blob-float-delayed {
                    0%, 100% { transform: translate(0, 0) scale(1.1); }
                    33% { transform: translate(-40px, 30px) scale(0.9); }
                    66% { transform: translate(50px, -20px) scale(1); }
                }
                @keyframes blob-pulse {
                    0%, 100% { opacity: 0.1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(1.2); }
                }
                .animate-blob-float { animation: blob-float 20s infinite ease-in-out; }
                .animate-blob-float-delayed { animation: blob-float-delayed 25s infinite ease-in-out; }
                .animate-blob-pulse { animation: blob-pulse 15s infinite ease-in-out; }
            `}</style>
        </div>
    );
};
