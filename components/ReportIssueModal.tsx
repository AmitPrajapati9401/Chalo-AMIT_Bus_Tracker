import React, { useState } from 'react';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

interface ReportIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (report: { type: string; message: string }) => void;
  busId: string;
}

const issueTypes = ['Crowded', 'Skipped Stop', 'Driver Behavior', 'Vehicle Issue', 'Other'];

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ isOpen, onClose, onSubmit, busId }) => {
    const { design } = useDesign();
    const [selectedType, setSelectedType] = useState(issueTypes[0]);
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        await onSubmit({ type: selectedType, message });
        setIsSubmitting(false);
        onClose();
        setMessage('');
    };

    if (!isOpen) return null;

     const getModalContainerStyle = () => {
        switch (design) {
            case DesignStyle.FLAT:
                return "bg-[var(--color-background)] rounded-lg shadow-xl border border-gray-200/50";
            case DesignStyle.GLASSMORPHISM:
                return "bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl";
            case DesignStyle.MATERIAL3:
                return "bg-[var(--color-background)] rounded-3xl shadow-2xl";
            case DesignStyle.GHIBLI:
                return "bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-xl";
            case DesignStyle.CYBERPUNK:
                return "bg-black/80 border border-[var(--color-primary)] scanline-container";
            case DesignStyle.NEUBRUTALISM:
            default:
                return "bg-[var(--color-background)] border-4 border-[var(--color-primary)]";
        }
    }

    const getTextAreaClasses = () => {
        const base = "w-full text-lg p-3 mt-1 transition-all duration-200 focus:outline-none";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] rounded-lg placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-[var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-white/50`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-transparent rounded-lg placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] rounded-xl placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/50 text-[var(--color-primary)] border border-[var(--color-primary)] font-vt323 tracking-wider placeholder:text-[var(--color-primary)]/50 focus:shadow-[0_0_8px_var(--color-primary)]`;
            default: return `${base} bg-[var(--color-background)] text-[var(--color-foreground)] border-2 border-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:bg-white focus:shadow-[3px_3px_0px_var(--color-foreground)]`;
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50" onClick={onClose}>
            <div className={`${getModalContainerStyle()} p-6 w-full max-w-md m-4 flex flex-col gap-4`} onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-black text-[var(--color-primary)] tracking-tighter">Report an Issue</h2>
                    <button onClick={onClose} className="text-3xl font-bold text-[var(--color-foreground)] hover:text-[var(--color-primary)]">
                        &times;
                    </button>
                </div>
                <p className="text-sm text-[var(--color-foreground)]/80 -mt-2">For Bus: <span className="font-bold">{busId}</span></p>

                <div className="space-y-2">
                    <label className="font-bold text-[var(--color-foreground)]">Issue Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {issueTypes.map(type => (
                            <BrutalistButton key={type} onClick={() => setSelectedType(type)} isActive={selectedType === type} className="!text-xs !py-2">
                                {type}
                            </BrutalistButton>
                        ))}
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label htmlFor="report-message" className="font-bold text-[var(--color-foreground)]">Details (Optional)</label>
                    <textarea
                        id="report-message"
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        placeholder={`e.g., "The bus didn't stop at Dadar Station."`}
                        rows={3}
                        className={getTextAreaClasses()}
                    />
                </div>
                
                <div className="flex gap-2 justify-end">
                    <BrutalistButton onClick={onClose} className="!bg-transparent !text-[var(--color-primary)]">Cancel</BrutalistButton>
                    <BrutalistButton onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Submit Report'}
                    </BrutalistButton>
                </div>
            </div>
        </div>
    );
};
