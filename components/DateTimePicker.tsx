
import React from 'react';
import { DatePicker } from './DatePicker';
import { TimePicker } from './TimePicker';

interface DateTimePickerProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (date: Date) => void;
    initialValue?: Date;
    mode?: 'date' | 'time' | 'both';
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({ isOpen, onClose, onConfirm, initialValue, mode = 'both' }) => {
    if (mode === 'date') return <DatePicker isOpen={isOpen} onClose={onClose} onConfirm={onConfirm} initialValue={initialValue} />;
    if (mode === 'time') return <TimePicker isOpen={isOpen} onClose={onClose} onConfirm={onConfirm} initialValue={initialValue} />;
    
    // For 'both', we handle sequentially or just default to Date for this shell
    return <DatePicker isOpen={isOpen} onClose={onClose} onConfirm={onConfirm} initialValue={initialValue} />;
};
