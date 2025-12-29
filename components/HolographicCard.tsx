import React from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, Pass } from '../types';

interface HolographicCardProps {
    pass: Pass | null;
    balance: number;
    className?: string;
}

export const HolographicCard: React.FC<HolographicCardProps> = ({ pass, balance, className = '' }) => {
    const { design } = useDesign();
    
    // Base card styles
    const cardBase = "relative w-full aspect-[1.586] rounded-2xl p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-300 group cursor-pointer";
    
    // Holographic effect CSS
    const holoStyle = {
        background: design === DesignStyle.CYBERPUNK 
            ? "linear-gradient(135deg, #000, #111)" 
            : "linear-gradient(135deg, #1a1a1a, #2d2d2d)",
        color: "white"
    };

    const holoOverlay = "absolute inset-0 opacity-30 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shine_3s_infinite]";

    return (
        <div className={`${cardBase} ${className}`} style={holoStyle}>
            <div className={holoOverlay}></div>
            <style>{`
                @keyframes shine {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>

            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <h3 className="font-black text-2xl tracking-widest uppercase opacity-90 font-vt323">CHALO</h3>
                    <p className="text-[10px] font-mono tracking-widest opacity-70 uppercase">Universal Transit Pass</p>
                </div>
                <svg className="w-8 h-8 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12h20M2 12l4-4m-4 4 4 4M22 12l-4-4m4 4-4 4"/></svg>
            </div>

            <div className="relative z-10">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-[10px] opacity-60 uppercase mb-1 font-bold">Balance</p>
                        <p className="text-3xl font-mono font-bold tracking-tighter">₹{balance.toFixed(2)}</p>
                    </div>
                    {pass ? (
                        <div className="text-right">
                            <span className="bg-green-500 text-black text-[10px] font-bold px-2 py-1 rounded uppercase shadow-sm">{pass.type}</span>
                            <p className="text-[10px] mt-1 opacity-60">Valid: {new Date(pass.validUntil).toLocaleDateString()}</p>
                        </div>
                    ) : (
                        <div className="text-right opacity-50">
                            <p className="text-[10px] font-bold uppercase">No Pass</p>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Chip visual */}
            <div className="absolute top-1/2 right-6 -translate-y-1/2 w-10 h-7 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-500 opacity-80 border border-yellow-600 shadow-inner flex items-center justify-center">
                <div className="w-6 h-4 border border-yellow-700/30 rounded-[2px]"></div>
            </div>
        </div>
    );
};