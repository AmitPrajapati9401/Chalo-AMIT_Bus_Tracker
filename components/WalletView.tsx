
import React, { useState, useRef, useEffect } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, Transaction, Pass } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { PhoneNumberInput } from './PhoneNumberInput';
import { analyzeSpendingHabits } from '../services/geminiService';
import { HolographicCard } from './HolographicCard';

interface WalletViewProps {
    wallet: {
        balance: number;
        transactions: Transaction[];
    };
    onTopUp: (amount: number) => void;
    activePass: Pass | null;
    onBuyPass: (type: 'Daily' | 'Weekly' | 'Monthly', price: number) => void;
    onGiftPass: (type: 'Daily' | 'Weekly' | 'Monthly', price: number, recipient: string) => void;
}

const ScanFrameIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>;

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const { design } = useDesign();
    
    const getItemClasses = () => {
        switch(design) {
            case DesignStyle.FLAT: return "bg-[var(--color-secondary)]/30 rounded-lg border border-transparent";
            case DesignStyle.MATERIAL3: return "bg-[var(--color-secondary)]/20 rounded-2xl";
            case DesignStyle.GLASSMORPHISM: return "bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white";
            case DesignStyle.CYBERPUNK: return "bg-black/40 border-b border-[var(--color-primary)]/30 text-[var(--color-primary)]";
            default: return "border-b-2 border-[var(--color-foreground)]/10 pb-3 mb-3";
        }
    }

    const icon = transaction.description.includes("Ticket") ? "🚌" : transaction.description.includes("Pass") ? "🎫" : "💳";

    return (
        <div className={`flex justify-between items-center p-3 mb-2 ${getItemClasses()}`}>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center text-xl shadow-sm border border-[var(--color-foreground)]/10">
                    {icon}
                </div>
                <div>
                    <p className="font-bold text-sm md:text-base">{transaction.description}</p>
                    <p className="text-xs opacity-60 font-mono">{new Date(transaction.timestamp).toLocaleDateString()}</p>
                </div>
            </div>
            <p className={`font-black text-lg ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>
                {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toFixed(0)}
            </p>
        </div>
    );
};

const GiftPassModal: React.FC<{ onGift: (type: 'Daily' | 'Weekly' | 'Monthly', price: number, recipient: string) => void, onClose: () => void }> = ({ onGift, onClose }) => {
    const [recipient, setRecipient] = useState('+91');
    const [selectedPass, setSelectedPass] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');
    const passOptions = { Daily: 50, Weekly: 250, Monthly: 800 };

    const handleGift = () => {
        if (recipient.length < 12) { 
            alert("Please enter a valid phone number.");
            return;
        }
        onGift(selectedPass, passOptions[selectedPass], recipient);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--color-background)] p-6 rounded-2xl max-w-sm w-full border-2 border-[var(--color-foreground)] shadow-2xl animate-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-black text-[var(--color-primary)]">Gift a Pass 🎁</h2>
                    <button onClick={onClose} className="text-2xl">&times;</button>
                </div>
                <div className="space-y-6">
                    <PhoneNumberInput label="Friend's Number" name="recipient" value={recipient} onChange={setRecipient} required />
                    
                    <div>
                        <label className="text-xs font-bold text-[var(--color-foreground)]/80 uppercase tracking-wider mb-2 block">Select Pass Type</label>
                        <div className="grid grid-cols-3 gap-2">
                            {(Object.keys(passOptions) as Array<keyof typeof passOptions>).map(passType => (
                                <button 
                                    key={passType} 
                                    onClick={() => setSelectedPass(passType)} 
                                    className={`py-2 rounded-lg text-sm font-bold border-2 transition-all ${selectedPass === passType ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-text-on-primary)]' : 'border-[var(--color-foreground)]/20 hover:border-[var(--color-primary)]/50'}`}
                                >
                                    {passType}
                                    <div className="text-xs opacity-80 font-normal">₹{passOptions[passType]}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                    <BrutalistButton onClick={handleGift} className="w-full !py-3 !rounded-xl">
                        Send Gift (₹{passOptions[selectedPass]})
                    </BrutalistButton>
                </div>
            </div>
        </div>
    );
};

// --- Scan to Pay Modal ---
const ScanToPayModal: React.FC<{ onClose: () => void, onPay: (amount: number) => void }> = ({ onClose, onPay }) => {
    const [isScanning, setIsScanning] = useState(true);
    const [detected, setDetected] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    
    useEffect(() => {
        // Simulate scanning process
        const timer = setTimeout(() => {
            setDetected(true);
            setIsScanning(false);
        }, 3000);
        
        // Try to get camera
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (e) {
                console.error("Camera not available", e);
            }
        };
        startCamera();

        return () => {
            clearTimeout(timer);
            if(videoRef.current && videoRef.current.srcObject) {
                const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
                tracks.forEach(track => track.stop());
            }
        }
    }, []);

    const handleConfirmPayment = () => {
        onPay(25);
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black z-[6000] flex flex-col">
            <div className="absolute top-4 right-4 z-30">
                <button onClick={onClose} className="p-2 bg-white/20 rounded-full text-white hover:bg-white/40">&times;</button>
            </div>
            
            <div className="flex-grow relative overflow-hidden bg-black">
                {/* Camera Feed */}
                <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover opacity-70"></video>
                
                {/* Fallback Overlay if no camera */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 pointer-events-none"></div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className={`w-64 h-64 border-4 rounded-3xl relative transition-colors duration-300 ${detected ? 'border-green-500 bg-green-500/10' : 'border-white/50'}`}>
                        {isScanning && (
                            <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_20px_red] animate-[scan_2s_infinite_linear]"></div>
                        )}
                        {/* Corner markers */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white -mt-1 -ml-1"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white -mt-1 -mr-1"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white -mb-1 -ml-1"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white -mb-1 -mr-1"></div>
                    </div>
                </div>
                
                <div className="absolute bottom-10 left-0 right-0 text-center z-30">
                    <p className="text-white font-bold text-lg animate-pulse bg-black/50 inline-block px-4 py-2 rounded-full backdrop-blur-md">
                        {detected ? 'QR Detected!' : 'Align QR Code within frame'}
                    </p>
                </div>
            </div>

            {detected && (
                <div className="p-6 bg-[var(--color-background)] rounded-t-3xl -mt-6 relative z-20 animate-slide-up border-t-4 border-[var(--color-primary)]">
                    <h3 className="text-xl font-black text-[var(--color-foreground)] mb-2">Payment Request</h3>
                    <div className="flex justify-between items-center mb-6 p-4 bg-[var(--color-secondary)]/30 rounded-xl border border-[var(--color-foreground)]/10">
                        <div>
                            <p className="text-sm font-bold opacity-70">Merchant</p>
                            <p className="font-black text-lg">Chalo Bus Services</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-bold opacity-70">Amount</p>
                            <p className="font-black text-2xl text-[var(--color-primary)]">₹25.00</p>
                        </div>
                    </div>
                    <BrutalistButton onClick={handleConfirmPayment} className="w-full !py-4 !text-xl">
                        Confirm Payment
                    </BrutalistButton>
                </div>
            )}
            <style>{`@keyframes scan { 0% { top: 0%; } 100% { top: 100%; } }`}</style>
        </div>
    );
};

export const WalletView: React.FC<WalletViewProps> = ({ wallet, onTopUp, activePass, onBuyPass, onGiftPass }) => {
    const { design } = useDesign();
    const [isGifting, setIsGifting] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [analysis, setAnalysis] = useState<{recommendation: string, savings: string} | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    
    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        try {
            const result = await analyzeSpendingHabits(wallet.transactions);
            setAnalysis(result);
        } catch (e) {
            console.error("Analysis failed", e);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handlePayment = (amount: number) => {
        // Note: In a real app, this would call a prop function to deduct balance.
        // Since we only have onTopUp in props here, we simulate UI feedback only.
        // The implementation assumes a prop onDebit would exist or handled via context.
        alert(`Payment of ₹${amount} Successful! Balance will update shortly.`);
        setIsScanning(false);
    }

    const passOptions = [ { type: 'Daily' as const, price: 50 }, { type: 'Weekly' as const, price: 250 }, { type: 'Monthly' as const, price: 800 }];
    
    return (
        <div className="flex-grow overflow-y-auto p-4">
            <div className="max-w-3xl mx-auto space-y-8">
                 <div className="flex justify-between items-end">
                    <h1 className="text-4xl font-black text-[var(--color-primary)] font-vt323 leading-none">WALLET</h1>
                    <div className="flex gap-2">
                        <button onClick={() => setIsScanning(true)} className="p-2 rounded-full bg-[var(--color-foreground)] text-[var(--color-background)] shadow-md hover:scale-105 transition-transform flex items-center gap-2 px-4 font-bold text-sm" title="Scan to Pay">
                            <ScanFrameIcon /> Scan QR
                        </button>
                        <BrutalistButton onClick={() => setIsGifting(true)} className="!py-1 !px-3 !text-xs !rounded-full">🎁 Gift</BrutalistButton>
                    </div>
                </div>

                {/* Holographic Card */}
                <HolographicCard pass={activePass} balance={wallet.balance} />

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <BrutalistButton onClick={() => onTopUp(100)} className="!bg-[var(--color-secondary)]/30 !text-[var(--color-foreground)] !border-[var(--color-foreground)]/20 hover:!border-[var(--color-foreground)]">
                        + ₹100
                    </BrutalistButton>
                     <BrutalistButton onClick={() => onTopUp(500)} className="!bg-[var(--color-secondary)]/30 !text-[var(--color-foreground)] !border-[var(--color-foreground)]/20 hover:!border-[var(--color-foreground)]">
                        + ₹500
                    </BrutalistButton>
                </div>
                
                {/* Pass Store */}
                <div>
                    <h2 className="text-lg font-bold text-[var(--color-foreground)] uppercase tracking-wide mb-4 border-b-2 border-[var(--color-foreground)]/10 pb-2">Buy Passes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {passOptions.map(pass => (
                            <button 
                                key={pass.type} 
                                onClick={() => onBuyPass(pass.type, pass.price)} 
                                className="p-4 rounded-xl border-2 border-[var(--color-foreground)]/10 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 transition-all text-left group"
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-black text-lg uppercase">{pass.type}</span>
                                    <span className="text-[var(--color-primary)] group-hover:translate-x-1 transition-transform">&rarr;</span>
                                </div>
                                <p className="font-mono text-sm opacity-70">₹{pass.price}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* AI Spending Analysis */}
                <div className={`p-5 border-2 border-purple-500/30 bg-purple-500/5 rounded-2xl relative overflow-hidden`}>
                    <div className="absolute -right-4 -top-4 text-6xl opacity-10">🤖</div>
                    <div className="relative z-10">
                        <h3 className="text-lg font-black text-purple-600 mb-2 uppercase">Spending Insights</h3>
                        {!analysis ? (
                            <div className="flex justify-between items-center">
                                <p className="text-sm opacity-70">See how you can save more on travel.</p>
                                <button onClick={handleAnalyze} disabled={isAnalyzing} className="text-xs font-bold bg-purple-600 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                                    {isAnalyzing ? "..." : "Analyze Now"}
                                </button>
                            </div>
                        ) : (
                            <div className="animate-fade-in-up">
                                <p className="font-medium mb-1">{analysis.recommendation}</p>
                                <p className="text-sm text-purple-700 font-bold">Potential Savings: {analysis.savings}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Transactions */}
                <div>
                    <h2 className="text-lg font-bold text-[var(--color-foreground)] uppercase tracking-wide mb-4 border-b-2 border-[var(--color-foreground)]/10 pb-2">History</h2>
                    <div className="max-h-64 overflow-y-auto custom-scrollbar pr-2">
                        {wallet.transactions.length > 0 ? (
                            wallet.transactions.map(tx => <TransactionItem key={tx.id} transaction={tx} />)
                        ) : (
                            <p className="text-center text-[var(--color-foreground)]/40 py-4 italic">No recent activity.</p>
                        )}
                    </div>
                </div>
            </div>
            {isGifting && <GiftPassModal onGift={onGiftPass} onClose={() => setIsGifting(false)} />}
            {isScanning && <ScanToPayModal onClose={() => setIsScanning(false)} onPay={handlePayment} />}
        </div>
    );
};
