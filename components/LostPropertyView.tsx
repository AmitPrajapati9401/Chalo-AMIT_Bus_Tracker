
import React, { useState } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, countries } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { PhoneNumberInput } from './PhoneNumberInput';
import { DatePicker } from './DatePicker';
import { TimePicker } from './TimePicker';

// --- Icons ---
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const AlertCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;

interface FoundMatch {
  id: string;
  name: string;
  location: string;
  matchConfidence: number;
  image: string;
}

const categories = ['Wallet', 'Electronics', 'Bag/Luggage', 'Jewelry', 'Documents', 'Clothing', 'Other'];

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
  options?: string[];
  readOnly?: boolean;
  onClick?: () => void;
}> = ({ label, name, type = 'text', value, onChange, required, placeholder, isTextArea, isSelect, options, readOnly, onClick }) => {
    const { design } = useDesign();

    const getElementClasses = () => {
        const base = "w-full text-base p-3 mt-1 transition-all duration-200 focus:outline-none block";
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
        <div className="w-full">
            <label className="text-xs font-bold text-[var(--color-foreground)]/80 uppercase tracking-wider block mb-1">
                {label}{required && '*'}
            </label>
            {isTextArea ? (
                <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} required={required} rows={3} className={getElementClasses()} />
            ) : isSelect ? (
                <div className="relative">
                    <select name={name} value={value} onChange={onChange} required={required} className={`${getElementClasses()} appearance-none pr-8`} style={{ colorScheme: 'dark' }}>
                        <option value="" disabled>Select Option</option>
                        {options?.map(opt => <option key={opt} value={opt} className="bg-[var(--color-background)] text-[var(--color-foreground)]">{opt}</option>)}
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
        </div>
    );
};

export const LostPropertyView: React.FC = () => {
    const { design } = useDesign();
    const [formData, setFormData] = useState({
        fullName: '', mobile: '+91', email: '',
        routeNo: '', busNo: '',
        date: '', time: '',
        category: '', itemName: '', description: ''
    });
    
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [matches, setMatches] = useState<FoundMatch[] | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePhoneChange = (value: string) => {
        setFormData(prev => ({...prev, mobile: value}));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
            setMatches(null); 
        }
    };

    const handleScanForMatches = () => {
        if (!image) return;
        setIsScanning(true);
        setTimeout(() => {
            setIsScanning(false);
            setMatches([
                { id: 'f1', name: 'Black Leather Wallet', location: 'Andheri Depot Lost & Found', matchConfidence: 88, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=150&h=150&fit=crop' },
                { id: 'f2', name: 'Generic Black Cardholder', location: 'Dadar Station Office', matchConfidence: 65, image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=150&h=150&fit=crop' }
            ]);
        }, 2500);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            alert("Report Submitted Successfully! Reference ID: #LP-2024-889");
            setIsSubmitting(false);
        }, 1500);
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
                    <h1 className="text-4xl font-black text-[var(--color-primary)] mb-2 font-vt323">REPORT LOST PROPERTY</h1>
                    <p className="text-[var(--color-foreground)]/80 max-w-md mx-auto">
                        Provide details about your lost item. Our AI system will try to match it with items found in our depots.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                    {/* Section 1 */}
                    <section>
                        <h3 className={getSectionHeaderClasses()}>
                            <span className={getStepBadgeClasses()}>1</span>
                            Item Information
                        </h3>
                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField label="Item Name" name="itemName" value={formData.itemName} onChange={handleChange} required placeholder="e.g., Black Leather Wallet" />
                                <InputField label="Category" name="category" value={formData.category} onChange={handleChange} required isSelect options={categories} />
                            </div>

                            {/* Image Upload Area */}
                            <div className={`p-6 rounded-xl border-2 border-dashed ${design === DesignStyle.CYBERPUNK ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-[var(--color-foreground)]/30 bg-[var(--color-secondary)]/20'}`}>
                                <label className="block text-sm font-bold text-[var(--color-foreground)] mb-4">Upload Photo (For Visual Matching)</label>
                                <div className="flex flex-col md:flex-row gap-6 items-start">
                                    <div className="flex-1 w-full">
                                        <div className="relative rounded-lg p-8 hover:bg-[var(--color-foreground)]/5 transition cursor-pointer group text-center border border-[var(--color-foreground)]/10 bg-[var(--color-background)]">
                                            <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                            <div className="mx-auto mb-2 text-[var(--color-foreground)]/50 group-hover:text-[var(--color-primary)] transition-colors w-10 h-10 flex items-center justify-center">
                                                <UploadIcon />
                                            </div>
                                            <p className="text-sm font-bold text-[var(--color-foreground)]">Click to upload or drag and drop</p>
                                            <p className="text-xs text-[var(--color-foreground)]/60 mt-1">JPG, PNG up to 5MB</p>
                                        </div>
                                    </div>

                                    {imagePreview && (
                                        <div className="flex-1 w-full">
                                            <div className="relative rounded-lg overflow-hidden border border-[var(--color-foreground)]/20 h-40 w-full bg-[var(--color-background)] flex items-center justify-center">
                                                <img src={imagePreview} alt="Preview" className="h-full object-contain" />
                                            </div>
                                            <BrutalistButton 
                                                type="button" 
                                                onClick={handleScanForMatches} 
                                                disabled={isScanning} 
                                                className="w-full mt-3 flex items-center justify-center gap-2 !py-3"
                                            >
                                                {isScanning ? 'Scanning...' : <><SearchIcon /> Scan for Matches</>}
                                            </BrutalistButton>
                                        </div>
                                    )}
                                </div>

                                {/* Matches */}
                                {matches && matches.length > 0 && (
                                    <div className="mt-6 animate-fade-in-up">
                                        <div className="flex items-center gap-2 mb-3 text-green-600">
                                            <CheckCircleIcon />
                                            <h4 className="font-bold">Potential Matches Found</h4>
                                        </div>
                                        <div className="space-y-3">
                                            {matches.map(match => (
                                                <div key={match.id} className="flex items-center gap-4 p-3 rounded-lg bg-[var(--color-background)] border border-green-500/30 shadow-sm">
                                                    <img src={match.image} alt={match.name} className="w-12 h-12 rounded object-cover bg-[var(--color-secondary)]" />
                                                    <div className="flex-1">
                                                        <p className="font-bold text-sm text-[var(--color-foreground)]">{match.name}</p>
                                                        <p className="text-xs text-[var(--color-foreground)]/70 flex items-center gap-1">
                                                            <MapPinIcon /> Found at: {match.location}
                                                        </p>
                                                    </div>
                                                    <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                                                        {match.matchConfidence}% Match
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-[var(--color-foreground)]/60 mt-3 italic">* Items need verification at the depot.</p>
                                    </div>
                                )}
                            </div>

                            <InputField label="Description / Unique Identifiers" name="description" value={formData.description} onChange={handleChange} required isTextArea placeholder="Any distinct marks, stickers, scratches..." />
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h3 className={getSectionHeaderClasses()}>
                            <span className={getStepBadgeClasses()}>2</span>
                            Incident Details
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <InputField label="Route Number" name="routeNo" value={formData.routeNo} onChange={handleChange} required placeholder="e.g., 356 LTD" />
                            <InputField label="Bus Number (Optional)" name="busNo" value={formData.busNo} onChange={handleChange} placeholder="e.g., MH-01-CV-1234" />
                            <InputField 
                                label="Date of Loss" 
                                name="date" 
                                value={formData.date} 
                                onChange={() => {}} 
                                required 
                                readOnly 
                                onClick={() => setShowDatePicker(true)} 
                                placeholder="Select Date"
                            />
                            <InputField 
                                label="Approx. Time" 
                                name="time" 
                                value={formData.time} 
                                onChange={() => {}} 
                                required 
                                readOnly 
                                onClick={() => setShowTimePicker(true)}
                                placeholder="Select Time"
                            />
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h3 className={getSectionHeaderClasses()}>
                            <span className={getStepBadgeClasses()}>3</span>
                            Contact Info
                        </h3>
                        <div className="space-y-6">
                            <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
                            <div className="grid md:grid-cols-2 gap-6">
                                <PhoneNumberInput label="Mobile Number" name="mobile" value={formData.mobile} onChange={handlePhoneChange} required />
                                <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                            </div>
                        </div>
                    </section>

                    {/* Footer */}
                    <div className="pt-6 border-t-2 border-[var(--color-foreground)]/10">
                        <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 mb-6 flex gap-3 rounded-r-lg">
                            <div className="text-yellow-600 mt-0.5"><AlertCircleIcon /></div>
                            <p className="text-sm text-yellow-800">
                                <strong>Note:</strong> Submitting a false report is a punishable offense. Found items are held at the central depot for 15 days before being auctioned.
                            </p>
                        </div>
                        <BrutalistButton type="submit" disabled={isSubmitting} className="w-full !py-4 !text-xl">
                            {isSubmitting ? 'Submitting Report...' : 'Submit Lost Property Report'}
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
