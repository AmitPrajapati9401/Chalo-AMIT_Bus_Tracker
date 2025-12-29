
import React, { useState, useEffect, useMemo } from 'react';
import { BrutalistButton } from './BrutalistButton';

interface DatePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: Date) => void;
  initialValue?: Date;
}

const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const DatePicker: React.FC<DatePickerProps> = ({ isOpen, onClose, onConfirm, initialValue }) => {
    const [currentDate, setCurrentDate] = useState(initialValue || new Date());
    const [selectedDate, setSelectedDate] = useState(initialValue || new Date());

    useEffect(() => {
        if (isOpen) {
            const initDate = initialValue || new Date();
            setCurrentDate(initDate);
            setSelectedDate(initDate);
        }
    }, [isOpen, initialValue]);

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const calendarGrid = useMemo(() => {
        const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const grid: (number | null)[] = [];

        for (let i = 0; i < firstDayOfMonth; i++) {
            grid.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            grid.push(i);
        }
        return grid;
    }, [currentMonth, currentYear]);

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    };

    const handleDateClick = (day: number) => {
        setSelectedDate(new Date(currentYear, currentMonth, day));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[5000]" onClick={onClose}>
            <div className="w-full max-w-sm m-4 bg-[var(--color-background)] text-[var(--color-foreground)] rounded-2xl shadow-2xl flex flex-col border-2 border-[var(--color-foreground)]" onClick={(e) => e.stopPropagation()}>
                <header className="p-6 bg-[var(--color-primary)]/10">
                    <h2 className="text-sm font-semibold uppercase text-[var(--color-foreground)]/80">Select Date</h2>
                    <p className="text-3xl font-bold text-[var(--color-primary)] mt-1">
                        {selectedDate.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                </header>

                <main className="p-4">
                     <div className="flex justify-between items-center mb-4 px-2">
                        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-[var(--color-secondary)] text-[var(--color-foreground)]/80 hover:text-[var(--color-foreground)]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        <span className="font-semibold text-lg">{months[currentMonth]} {currentYear}</span>
                        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-[var(--color-secondary)] text-[var(--color-foreground)]/80 hover:text-[var(--color-foreground)]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>
                    <div className="grid grid-cols-7 text-center text-sm font-bold text-[var(--color-foreground)]/70 mb-2">
                        {daysOfWeek.map(day => <div key={day} className="w-10 h-10 flex items-center justify-center">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-y-1">
                        {calendarGrid.map((day, index) => {
                            const isSelected = day !== null && day === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear();
                            const isToday = day !== null && new Date().toDateString() === new Date(currentYear, currentMonth, day).toDateString();
                            
                            return (
                                <div key={index} className="w-10 h-10 flex items-center justify-center mx-auto">
                                    {day && (
                                        <button
                                            onClick={() => handleDateClick(day)}
                                            className={`w-full h-full rounded-full font-semibold transition-colors
                                                ${isSelected ? 'bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : ''}
                                                ${!isSelected && isToday ? 'border-2 border-[var(--color-primary)]' : ''}
                                                ${!isSelected ? 'hover:bg-[var(--color-secondary)]' : ''}
                                            `}
                                        >
                                            {day}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </main>

                <footer className="flex justify-end gap-2 p-4">
                    <BrutalistButton onClick={onClose} className="!bg-transparent !text-[var(--color-primary)] hover:!bg-[var(--color-primary)]/20 !border-none !font-bold">Cancel</BrutalistButton>
                    <BrutalistButton onClick={() => onConfirm(selectedDate)} className="!bg-[var(--color-primary)] !text-[var(--color-text-on-primary)] hover:!brightness-110 !border-none !font-bold">OK</BrutalistButton>
                </footer>
            </div>
        </div>
    );
};
