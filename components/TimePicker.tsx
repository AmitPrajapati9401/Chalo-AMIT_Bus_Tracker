
import React, { useState, useEffect, useRef } from 'react';
import { BrutalistButton } from './BrutalistButton';

interface TimePickerProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (date: Date) => void;
    initialValue?: Date;
}

const KeyboardIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect><line x1="7" y1="9" x2="7.01" y2="9"></line><line x1="11" y1="9" x2="11.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line><line x1="7" y1="13" x2="7.01" y2="13"></line><line x1="11" y1="13" x2="11.01" y2="13"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="7" y1="17" x2="15" y2="17"></line>
    </svg>
);

const ClockIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
);


export const TimePicker: React.FC<TimePickerProps> = ({ isOpen, onClose, onConfirm, initialValue }) => {
    const [view, setView] = useState<'hour' | 'minute'>('hour');
    const [mode, setMode] = useState<'clock' | 'keyboard'>('clock');
    const [selectedDate, setSelectedDate] = useState(initialValue || new Date());
    
    // State for the text inputs
    const [hourInput, setHourInput] = useState('');
    const [minuteInput, setMinuteInput] = useState('');
    const hourInputRef = useRef<HTMLInputElement>(null);
    const minuteInputRef = useRef<HTMLInputElement>(null);

    const updateInputsFromDate = (date: Date) => {
        setHourInput((date.getHours() % 12 || 12).toString());
        setMinuteInput(date.getMinutes().toString().padStart(2, '0'));
    };

    useEffect(() => {
        if (isOpen) {
            const initial = initialValue || new Date();
            setSelectedDate(initial);
            updateInputsFromDate(initial);
            setView('hour');
            setMode('clock'); // Reset to clock mode on open
        }
    }, [isOpen, initialValue]);
    
    const handleHourInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value.length > 2) return;
        setHourInput(value);

        if (value.length >= 2) {
            minuteInputRef.current?.focus();
            minuteInputRef.current?.select();
        }

        const numericValue = parseInt(value, 10);
        if (!isNaN(numericValue) && numericValue >= 1 && numericValue <= 12) {
            const newDate = new Date(selectedDate);
            const isPM = newDate.getHours() >= 12;
            let newHour = numericValue;
            if (isPM && numericValue < 12) newHour += 12;
            if (!isPM && numericValue === 12) newHour = 0; // 12 AM is hour 0
            newDate.setHours(newHour);
            setSelectedDate(newDate);
        }
    };
    
    const handleMinuteInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        if (value.length > 2) return;
        setMinuteInput(value);
        
        const numericValue = parseInt(value, 10);
        if (!isNaN(numericValue) && numericValue >= 0 && numericValue <= 59) {
            const newDate = new Date(selectedDate);
            newDate.setMinutes(numericValue);
            setSelectedDate(newDate);
        }
    };

    const handleInputBlur = (field: 'hour' | 'minute') => {
        if (field === 'hour') {
            const numericValue = parseInt(hourInput, 10);
            if (isNaN(numericValue) || numericValue < 1 || numericValue > 12) {
                setHourInput((selectedDate.getHours() % 12 || 12).toString());
            } else {
                 setHourInput(numericValue.toString());
            }
        } else {
            const numericValue = parseInt(minuteInput, 10);
             if (isNaN(numericValue) || numericValue < 0 || numericValue > 59) {
                setMinuteInput(selectedDate.getMinutes().toString().padStart(2, '0'));
            } else {
                 setMinuteInput(numericValue.toString().padStart(2, '0'));
            }
        }
    };

    const handleSetAmPm = (ampm: 'AM' | 'PM') => {
        const newDate = new Date(selectedDate);
        const currentHours = newDate.getHours();
        if (ampm === 'PM' && currentHours < 12) {
            newDate.setHours(currentHours + 12);
        } else if (ampm === 'AM' && currentHours >= 12) {
            newDate.setHours(currentHours - 12);
        }
        setSelectedDate(newDate);
        updateInputsFromDate(newDate);
    };
    
    const toggleMode = () => {
        if (mode === 'clock') {
            setMode('keyboard');
        } else {
            setMode('clock');
            setView('hour'); // Go back to hour selection on clock
        }
    }

    const AnalogClock: React.FC = () => {
        const isHourView = view === 'hour';
        const size = 256;
        const center = size / 2;
        const radius = size / 2 - 24;

        const handleClockClick = (value: number) => {
            const newDate = new Date(selectedDate);
            if (isHourView) {
                const currentHours = newDate.getHours();
                const isPM = currentHours >= 12;
                let newHour = value;
                if (isPM && value < 12) newHour += 12;
                if (!isPM && value === 12) newHour = 0;
                newDate.setHours(newHour);
                setSelectedDate(newDate);
                updateInputsFromDate(newDate);
                setView('minute');
            } else {
                newDate.setMinutes(value);
                setSelectedDate(newDate);
                updateInputsFromDate(newDate);
            }
        };

        const currentHour = selectedDate.getHours();
        const currentMinute = selectedDate.getMinutes();
        const displayHour = currentHour % 12 || 12;
        const handAngle = (isHourView ? (displayHour * 30) : (currentMinute * 6)) - 90;
        
        const labels = isHourView
            ? Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: `${i + 1}` }))
            : Array.from({ length: 12 }, (_, i) => ({ value: i * 5, label: (i * 5).toString().padStart(2, '0') }));
        
        const handLength = isHourView ? (displayHour > 0 && displayHour <= 12 ? radius * 0.75 : radius * 0.5) : radius * 0.9;

        return (
            <div className="flex items-center justify-center p-4">
                 <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                    <circle cx={center} cy={center} r={radius + 20} fill="var(--color-secondary)" />
                    <line x1={center} y1={center} 
                          x2={center + handLength * Math.cos(handAngle * Math.PI / 180)}
                          y2={center + handLength * Math.sin(handAngle * Math.PI / 180)}
                          stroke="var(--color-primary)" strokeWidth="2.5" />
                    <circle cx={center} cy={center} r="4" fill="var(--color-primary)" />
                    
                    {labels.map(({ value, label }, index) => {
                        const angle = (index * 30) - 60;
                        const x = center + radius * Math.cos(angle * Math.PI / 180);
                        const y = center + radius * Math.sin(angle * Math.PI / 180);
                        const isSelected = isHourView ? value === displayHour : value === currentMinute;

                        return (
                             <g key={value} onClick={() => handleClockClick(value)} className="cursor-pointer">
                                {isSelected && <circle cx={x} cy={y} r="20" fill="var(--color-primary)" />}
                                <text x={x} y={y} dy="0.35em" textAnchor="middle" 
                                      className={`text-lg font-semibold ${isSelected ? 'fill-[var(--color-text-on-primary)]' : 'fill-[var(--color-foreground)]'}`}>
                                    {label}
                                </text>
                            </g>
                        )
                    })}
                </svg>
            </div>
        );
    };

    if (!isOpen) return null;
    
    const isAM = selectedDate.getHours() < 12;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
            <div className="w-full max-w-sm m-4 bg-[var(--color-background)] text-[var(--color-foreground)] rounded-2xl shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
                <header className="p-4 border-b border-[var(--color-foreground)]/20">
                    <h2 className="text-sm font-semibold text-[var(--color-foreground)]/80">Select time</h2>
                    <div className="flex items-center justify-start gap-2 mt-4">
                        <div className="flex items-center bg-[var(--color-secondary)] rounded-lg p-1">
                            {mode === 'clock' ? (
                                <>
                                    <button onClick={() => setView('hour')} className={`text-5xl font-light px-4 py-2 rounded-lg ${view === 'hour' ? 'bg-[var(--color-primary)]/30' : 'bg-transparent'}`}>
                                        {(selectedDate.getHours() % 12 || 12).toString()}
                                    </button>
                                    <span className="text-5xl font-light text-[var(--color-foreground)]/50 pb-2">:</span>
                                    <button onClick={() => setView('minute')} className={`text-5xl font-light px-4 py-2 rounded-lg ${view === 'minute' ? 'bg-[var(--color-primary)]/30' : 'bg-transparent'}`}>
                                        {selectedDate.getMinutes().toString().padStart(2, '0')}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <input
                                        ref={hourInputRef}
                                        type="text"
                                        value={hourInput}
                                        onChange={handleHourInputChange}
                                        onBlur={() => handleInputBlur('hour')}
                                        className="text-5xl font-light p-2 rounded-lg bg-[var(--color-primary)]/30 w-24 text-center"
                                    />
                                    <span className="text-5xl font-light text-[var(--color-foreground)]/50 pb-2">:</span>
                                    <input
                                        ref={minuteInputRef}
                                        type="text"
                                        value={minuteInput}
                                        onChange={handleMinuteInputChange}
                                        onBlur={() => handleInputBlur('minute')}
                                        className="text-5xl font-light p-2 rounded-lg bg-[var(--color-primary)]/30 w-24 text-center"
                                    />
                                </>
                            )}
                        </div>
                        <div className="flex flex-col border-2 border-[var(--color-secondary)] rounded-lg overflow-hidden">
                            <button onClick={() => handleSetAmPm('AM')} className={`px-3 py-[13px] text-lg font-semibold ${isAM ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'text-[var(--color-foreground)]/70'}`}>AM</button>
                            <button onClick={() => handleSetAmPm('PM')} className={`px-3 py-[13px] text-lg font-semibold border-t-2 border-[var(--color-secondary)] ${!isAM ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'text-[var(--color-foreground)]/70'}`}>PM</button>
                        </div>
                    </div>
                </header>

                <main className="flex-grow min-h-[280px]">
                    {mode === 'clock' ? <AnalogClock /> : <div className="p-4 text-center text-[var(--color-foreground)]/70">Enter time using your keyboard.</div>}
                </main>
                
                <footer className="flex justify-between items-center gap-2 p-4">
                    <button onClick={toggleMode} className="p-2 rounded-full hover:bg-[var(--color-secondary)] text-[var(--color-foreground)]/70" aria-label={mode === 'clock' ? 'Switch to keyboard input' : 'Switch to clock input'}>
                       {mode === 'clock' ? <KeyboardIcon /> : <ClockIcon />}
                    </button>
                    <div className="flex gap-2">
                        <BrutalistButton onClick={onClose} className="!bg-transparent !text-[var(--color-primary)] hover:!bg-[var(--color-primary)]/20 !border-none !font-bold">Cancel</BrutalistButton>
                        <BrutalistButton onClick={() => onConfirm(selectedDate)} className="!bg-[var(--color-primary)] !text-[var(--color-text-on-primary)] hover:!brightness-110 !border-none !font-bold">OK</BrutalistButton>
                    </div>
                </footer>
            </div>
        </div>
    );
};
