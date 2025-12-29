
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, countries } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { PhoneNumberInput } from './PhoneNumberInput';
import { DatePicker } from './DatePicker';
import { TimePicker } from './TimePicker';

// --- Icons ---
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>;
const AlertCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;

// --- Types ---
interface FeedbackFormData {
    fullName: string;
    mobile: string;
    busNo: string;
    routeNo: string;
    date: string;
    time: string;
    issueType: string;
    comments: string;
    email: string;
}

// --- Helper Components ---
const InputField: React.FC<{
    label: string;
    name: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    required?: boolean;
    placeholder?: string;
    isTextArea?: boolean;
    isSelect?: boolean;
    options?: { label: string; value: string }[];
    error?: string;
    readOnly?: boolean;
    onClick?: () => void;
}> = ({ label, name, type = 'text', value, onChange, required = false, placeholder, isTextArea = false, isSelect = false, options, error, readOnly, onClick }) => {
    const { design } = useDesign();

    const getElementClasses = () => {
        const base = "w-full text-base p-3 mt-1 transition-all duration-200 focus:outline-none block";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] rounded-lg placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-[var(--color-primary)]`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:ring-2 focus:ring-white/50`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)] text-[var(--color-foreground)] border border-transparent rounded-lg placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] text-[var(--color-foreground)] border border-[var(--color-secondary)] rounded-xl placeholder:text-[var(--color-foreground)]/50 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/50`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/50 text-[var(--color-primary)] border border-[var(--color-primary)] font-vt323 tracking-wider placeholder:text-[var(--color-primary)]/50 focus:shadow-[0_0_8px_var(--color-primary)]`;
            case DesignStyle.NEUBRUTALISM:
            default: return `${base} bg-[var(--color-background)] text-[var(--color-foreground)] border-2 border-[var(--color-foreground)] placeholder:text-[var(--color-foreground)]/50 focus:bg-white focus:shadow-[3px_3px_0px_var(--color-foreground)]`;
        }
    };
    
    return (
        <div className="w-full">
            <label className="text-xs font-bold text-[var(--color-foreground)]/80 uppercase tracking-wider block mb-1">
                {label}{required && '*'}
            </label>
            {isTextArea ? (
                <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} required={required} rows={4} className={getElementClasses()} />
            ) : isSelect ? (
                <div className="relative">
                    <select name={name} value={value} onChange={onChange} required={required} className={`${getElementClasses()} appearance-none pr-8`} style={{ colorScheme: 'dark' }}>
                        <option value="" disabled>Select Option</option>
                        {options?.map(opt => <option key={opt.value} value={opt.value} className="bg-[var(--color-background)] text-[var(--color-foreground)]">{opt.label}</option>)}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[var(--color-foreground)]">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
            ) : (
                <input 
                    type={type} 
                    name={name} 
                    value={value} 
                    onChange={onChange} 
                    placeholder={placeholder} 
                    required={required} 
                    readOnly={readOnly} 
                    onClick={onClick}
                    className={`${getElementClasses()} ${readOnly ? 'cursor-pointer' : ''}`} 
                />
            )}
            {error && <p className="text-red-500 text-sm mt-1 font-bold">{error}</p>}
        </div>
    );
};

// --- Main Component ---
export const FeedbackView: React.FC = () => {
    const { design } = useDesign();
    const [formData, setFormData] = useState<FeedbackFormData>({
        fullName: '',
        mobile: '+91',
        busNo: '',
        routeNo: '',
        date: '',
        time: '',
        issueType: '',
        comments: '',
        email: ''
    });
    const [errors, setErrors] = useState<Partial<FeedbackFormData>>({});
    const [wasOnBus, setWasOnBus] = useState(true);
    const [photo, setPhoto] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // Pothole Reporting State
    const [isPotholeMode, setIsPotholeMode] = useState(false);
    const [locationStatus, setLocationStatus] = useState<string>('');
    
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const issueOptions = [
        { label: 'Cleanliness', value: 'cleanliness' },
        { label: 'Driver Behavior', value: 'driver_behavior' },
        { label: 'AC Not Working', value: 'ac_issue' },
        { label: 'Rash Driving', value: 'rash_driving' },
        { label: 'Bus Stop Issue', value: 'bus_stop_issue' },
        { label: 'Staff Conduct', value: 'staff_conduct' },
        { label: 'Pothole / Road Issue', value: 'pothole' },
        { label: 'Other', value: 'other' },
    ];

    const handleIssueTypeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const val = e.target.value;
        handleChange(e);
        if (val === 'pothole') {
            setIsPotholeMode(true);
            setLocationStatus('Fetching location...');
            if ("geolocation" in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => setLocationStatus(`Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`),
                    () => setLocationStatus('Location access denied. Please describe location below.')
                );
            } else {
                setLocationStatus('Geolocation not supported.');
            }
        } else {
            setIsPotholeMode(false);
        }
    }

    const validate = (): boolean => {
        const newErrors: Partial<FeedbackFormData> = {};
        let isValid = true;

        if (!formData.issueType) { newErrors.issueType = 'Please select an issue type.'; isValid = false; }
        if (!formData.comments.trim()) { newErrors.comments = 'Comments are required.'; isValid = false; }
        
        if (formData.mobile.trim()) {
            const country = countries.find(c => formData.mobile.startsWith(c.code));
            if (country) {
                const numberPart = formData.mobile.substring(country.code.length);
                if (numberPart.length > 0 && numberPart.length !== country.digits) {
                    newErrors.mobile = `Invalid number length.`;
                    isValid = false;
                }
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof FeedbackFormData]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handlePhoneChange = (value: string) => {
        setFormData(prev => ({...prev, mobile: value}));
        if (errors.mobile) setErrors(prev => ({...prev, mobile: ''}));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            setTimeout(() => {
                alert(isPotholeMode ? 'Road issue reported to municipal authorities!' : 'Feedback submitted successfully! Thank you.');
                setIsSubmitting(false);
                // Reset form
                setFormData({ fullName: '', mobile: '+91', busNo: '', routeNo: '', date: '', time: '', issueType: '', comments: '', email: '' });
                setPhoto(null);
                setWasOnBus(true);
                setIsPotholeMode(false);
            }, 1500);
        }
    };

    const getSectionHeaderClasses = () => {
        return "text-xl font-black text-[var(--color-foreground)] mb-6 flex items-center gap-3 pb-2 border-b-2 border-[var(--color-foreground)]/10 font-vt323 uppercase tracking-wider";
    }

    const getStepBadgeClasses = () => {
        return "bg-[var(--color-primary)] text-[var(--color-text-on-primary)] w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-sans";
    }

    const getContainerClasses = () => {
        const base = "w-full max-w-3xl mx-auto my-8 p-6 md:p-8";
        switch (design) {
            case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-lg shadow-lg border border-[var(--color-foreground)]/10`;
            case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-3xl shadow-xl`;
            case DesignStyle.GLASSMORPHISM: return `${base} bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl`;
            case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg`;
            case DesignStyle.CYBERPUNK: return `${base} bg-black/50 border border-[var(--color-primary)] scanline-container`;
            default: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]`;
        }
    };

    return (
        <div className="flex-grow overflow-y-auto p-4">
            <div className={getContainerClasses()}>
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-black text-[var(--color-primary)] mb-2 font-vt323">GIVE FEEDBACK</h1>
                    <p className="text-[var(--color-foreground)]/80 max-w-md mx-auto">
                        Help us improve your journey or report infrastructure issues.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                    
                    {/* Section 1: Feedback Details */}
                    <section>
                        <h3 className={getSectionHeaderClasses()}>
                            <span className={getStepBadgeClasses()}>1</span>
                            Feedback Details
                        </h3>
                        <div className="space-y-6">
                            <InputField 
                                label="Issue Type" 
                                name="issueType" 
                                value={formData.issueType} 
                                onChange={handleIssueTypeChange} 
                                required 
                                isSelect 
                                options={issueOptions} 
                                error={errors.issueType}
                            />
                            
                            {isPotholeMode && (
                                <div className="bg-[var(--color-secondary)]/20 p-4 rounded-lg border border-[var(--color-primary)] flex items-center gap-3 text-sm font-bold text-[var(--color-foreground)]">
                                    <div className="p-2 bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-full"><MapPinIcon /></div>
                                    <div>{locationStatus}</div>
                                </div>
                            )}

                            <InputField 
                                label={isPotholeMode ? "Location Details / Description" : "Comments / Suggestions"}
                                name="comments" 
                                value={formData.comments} 
                                onChange={handleChange} 
                                required 
                                isTextArea 
                                placeholder={isPotholeMode ? "Near Landmark, opposite..." : "Please provide details about your experience..."}
                                error={errors.comments} 
                            />

                            {/* File Upload */}
                            <div className={`p-6 rounded-xl border-2 border-dashed ${design === DesignStyle.CYBERPUNK ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-[var(--color-foreground)]/30 bg-[var(--color-secondary)]/20'}`}>
                                <label className="block text-sm font-bold text-[var(--color-foreground)] mb-4 uppercase tracking-wider">Attach Photo {isPotholeMode ? "(Required)" : "(Optional)"}</label>
                                <div className="relative rounded-lg p-8 hover:bg-[var(--color-foreground)]/5 transition cursor-pointer group text-center border border-[var(--color-foreground)]/10 bg-[var(--color-background)]">
                                    <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    <div className="mx-auto mb-2 text-[var(--color-foreground)]/50 group-hover:text-[var(--color-primary)] transition-colors w-10 h-10 flex items-center justify-center">
                                        <UploadIcon />
                                    </div>
                                    <p className="text-sm font-bold text-[var(--color-foreground)]">{photo ? `Selected: ${photo.name}` : "Click to upload or drag and drop"}</p>
                                    <p className="text-xs text-[var(--color-foreground)]/60 mt-1">JPG, PNG up to 5MB</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Incident Details (Hidden for Potholes) */}
                    {!isPotholeMode && (
                        <section>
                            <h3 className={getSectionHeaderClasses()}>
                                <span className={getStepBadgeClasses()}>2</span>
                                Incident Details
                            </h3>
                            <div className="space-y-6">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-[var(--color-secondary)]/30 rounded-lg border border-[var(--color-foreground)]/10">
                                    <span className="text-base font-bold text-[var(--color-foreground)]">Did you travel on the bus?</span>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <BrutalistButton type="button" onClick={() => setWasOnBus(true)} isActive={wasOnBus} className="!px-6 !py-2 !text-sm">YES</BrutalistButton>
                                        <BrutalistButton type="button" onClick={() => setWasOnBus(false)} isActive={!wasOnBus} className="!px-6 !py-2 !text-sm">NO</BrutalistButton>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <InputField label="Route No." name="routeNo" value={formData.routeNo} onChange={handleChange} placeholder="e.g., 356 LTD" />
                                    <InputField label="Bus No. (Optional)" name="busNo" value={formData.busNo} onChange={handleChange} placeholder="e.g. MH-01-CV-1234" />
                                    <InputField 
                                        label="Date" 
                                        name="date" 
                                        value={formData.date} 
                                        onChange={() => {}}
                                        readOnly
                                        onClick={() => setShowDatePicker(true)}
                                        placeholder="Select Date"
                                    />
                                    <InputField 
                                        label="Time" 
                                        name="time" 
                                        value={formData.time} 
                                        onChange={() => {}}
                                        readOnly
                                        onClick={() => setShowTimePicker(true)}
                                        placeholder="Select Time"
                                    />
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Section 3: Contact Info */}
                    <section>
                        <h3 className={getSectionHeaderClasses()}>
                            <span className={getStepBadgeClasses()}>{isPotholeMode ? '2' : '3'}</span>
                            Contact Info
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="John Doe" />
                            <PhoneNumberInput label="Mobile Number" name="mobile" value={formData.mobile} onChange={handlePhoneChange} error={errors.mobile} />
                            <div className="md:col-span-2">
                                <InputField label="Email Address (Optional)" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                            </div>
                        </div>
                    </section>

                    {/* Footer */}
                    <div className="pt-6 border-t-2 border-[var(--color-foreground)]/10">
                        <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 mb-6 flex gap-3 rounded-r-lg">
                            <div className="text-blue-600 mt-0.5"><AlertCircleIcon /></div>
                            <p className="text-sm text-blue-800">
                                <strong>Privacy Note:</strong> Your contact details will only be used to update you on your feedback status.
                            </p>
                        </div>
                        <BrutalistButton type="submit" disabled={isSubmitting} className="w-full !py-4 !text-xl">
                            {isSubmitting ? 'Submitting...' : 'SUBMIT FEEDBACK'}
                        </BrutalistButton>
                    </div>

                </form>
            </div>
            <DatePicker 
                isOpen={showDatePicker} 
                onClose={() => setShowDatePicker(false)} 
                onConfirm={(date) => {
                    setFormData(prev => ({ ...prev, date: date.toLocaleDateString() }));
                    setShowDatePicker(false);
                }} 
            />
            <TimePicker
                isOpen={showTimePicker}
                onClose={() => setShowTimePicker(false)}
                onConfirm={(date) => {
                    setFormData(prev => ({ ...prev, time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }));
                    setShowTimePicker(false);
                }}
            />
        </div>
    );
};
