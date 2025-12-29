
import React, { useState, useEffect, useCallback } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface RateTripModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: () => void;
}

// Interactive Star Icon
const Star: React.FC<{ filled: boolean; onHover: () => void; onClick: () => void; }> = ({ filled, onHover, onClick }) => (
    <button 
        onMouseEnter={onHover} 
        onClick={onClick} 
        className={`text-4xl transition-transform duration-150 hover:scale-125 focus:outline-none ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
        type="button"
    >
        ★
    </button>
);

export const RateTripModal: React.FC<RateTripModalProps> = ({ isOpen, onClose, onSubmit }) => {
    const { design } = useDesign();
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [comment, setComment] = useState('');

    const handleSubmit = () => {
        if (rating > 0) {
            onSubmit();
            setSubmitted(true);
        }
    };
    
    const handleClose = useCallback(() => {
        // Reset state when closing
        setTimeout(() => {
            setSubmitted(false);
            setRating(0);
            setHoverRating(0);
            setComment('');
        }, 300); 
        onClose();
    }, [onClose]);

    // Auto-close after success
    useEffect(() => {
        let timer: number;
        if (submitted) {
            timer = window.setTimeout(() => {
                handleClose();
            }, 2500);
        }
        return () => clearTimeout(timer);
    }, [submitted, handleClose]);


    if (!isOpen) return null;

    const getModalContainerClasses = () => {
         switch(design) {
            case DesignStyle.NEUBRUTALISM: return "bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]";
            case DesignStyle.CYBERPUNK: return "bg-black border border-[var(--color-primary)] shadow-[0_0_20px_var(--color-primary)]";
            case DesignStyle.GLASSMORPHISM: return "bg-black/40 backdrop-blur-xl border border-white/20 text-white";
            case DesignStyle.MATERIAL3: return "bg-[var(--color-background)] rounded-[2rem] shadow-2xl";
            default: return "bg-[var(--color-background)] rounded-xl shadow-2xl border border-[var(--color-foreground)]/10";
        }
    }

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[5000] p-4 animate-in fade-in duration-200" onClick={handleClose}>
            <div 
                className={`${getModalContainerClasses()} p-8 max-w-sm w-full text-center transform transition-all`} 
                onClick={e => e.stopPropagation()}
            >
                {submitted ? (
                    <div className="animate-in zoom-in duration-300">
                        <div className="text-6xl mb-4 animate-bounce">🎉</div>
                        <h2 className="text-3xl font-black text-[var(--color-foreground)] mb-2 font-vt323">AWESOME!</h2>
                        <p className="text-lg font-bold text-[var(--color-primary)]">+10 Points Earned</p>
                        <p className="text-sm text-[var(--color-foreground)]/60 mt-2">Thanks for helping the community.</p>
                        <BrutalistButton onClick={handleClose} className="w-full mt-6">Close Now</BrutalistButton>
                    </div>
                ) : (
                    <div>
                        <h2 className="text-2xl font-black text-[var(--color-primary)] mb-2 font-vt323 uppercase tracking-wider">Rate Your Last Trip</h2>
                        <p className="text-sm text-[var(--color-foreground)]/70 mb-6">How was your journey?</p>
                        
                        <div className="flex justify-center gap-2 mb-6" onMouseLeave={() => setHoverRating(0)}>
                            {[1, 2, 3, 4, 5].map(i => (
                                <Star 
                                    key={i} 
                                    filled={(hoverRating || rating) >= i} 
                                    onHover={() => setHoverRating(i)} 
                                    onClick={() => setRating(i)} 
                                />
                            ))}
                        </div>
                        
                        <textarea 
                            placeholder="Any comments? (Cleanliness, Crowd...)" 
                            rows={3} 
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full p-3 bg-[var(--color-secondary)]/30 border-2 border-[var(--color-foreground)]/20 rounded-lg focus:border-[var(--color-primary)] focus:outline-none transition-colors mb-4 text-sm font-medium text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50" 
                        />
                        
                        <div className="flex gap-3">
                            <button 
                                onClick={handleClose}
                                className="flex-1 py-3 font-bold text-[var(--color-foreground)]/50 hover:text-[var(--color-foreground)] transition-colors"
                            >
                                Skip
                            </button>
                            <BrutalistButton 
                                onClick={handleSubmit} 
                                disabled={rating === 0} 
                                className="flex-1"
                            >
                                Submit
                            </BrutalistButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
