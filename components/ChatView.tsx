
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle, Message, MessageType, ChatChannel } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { getChatReply, getSmartReplies } from '../services/geminiService';

// --- Icons ---
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const MicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>;
const PollIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20v-6M6 20V10M18 20V4"/></svg>;
const PinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M19.82 2H4.18C2.97 2 2 2.97 2 4.18v15.64c0 1.21.97 2.18 2.18 2.18h15.64c1.21 0 2.18-.97 2.18-2.18V4.18C22 2.97 21.03 2 19.82 2zM12 16l-4-4h3V8h2v4h3l-4 4z"/></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const ChevronLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2" /><circle cx="12" cy="5" r="2" /><path d="M12 7v4" /><line x1="8" y1="16" x2="8" y2="16" /><line x1="16" y1="16" x2="16" y2="16" /></svg>;

// --- Mock Data ---
const mockChannels: ChatChannel[] = [
    { id: 'c1', name: 'Bus A-115', type: 'bus', participants: 42, pinnedMessage: '⚠️ Ticket Checker spotted at Worli Naka!' },
    { id: 'c2', name: 'Bus 356 LTD', type: 'bus', participants: 28 },
    { id: 'c3', name: 'Dadar Station (W)', type: 'stop', participants: 156, pinnedMessage: '📢 Last bus for 83 leaves at 11:30 PM.' },
    { id: 'c4', name: 'Andheri Station (E)', type: 'stop', participants: 89 },
    { id: 'c5', name: 'Bus 27', type: 'bus', participants: 15 },
    { id: 'c6', name: 'Bandra Station', type: 'stop', participants: 210 },
];

const initialMessages: Message[] = [
    { id: 'm1', sender: 'System', isMe: false, type: 'system', timestamp: '10:00 AM', content: 'Welcome to the channel. Keep it civil!' },
    { id: 'm2', sender: 'Rahul', isMe: false, type: 'text', timestamp: '10:05 AM', content: 'Anyone know if the 10:15 bus left?' },
    { id: 'm3', sender: 'You', isMe: true, type: 'text', timestamp: '10:06 AM', content: 'Just arrived at the stop. Wait time shows 5 mins.' },
    { 
        id: 'm4', 
        sender: 'Priya', 
        isMe: false, 
        type: 'poll', 
        timestamp: '10:08 AM', 
        pollData: {
            question: 'Is the bus crowded?',
            options: [
                { id: 'opt1', text: 'Empty Seats', votes: 2 },
                { id: 'opt2', text: 'Standing Only', votes: 12 },
                { id: 'opt3', text: 'Packed like Sardines', votes: 8 }
            ],
            totalVotes: 22
        }
    },
    { id: 'm5', sender: 'Vikram', isMe: false, type: 'text', timestamp: '10:10 AM', content: 'AC is not working effectively today 🥵' },
];

// --- Sub-components ---

const PollBubble: React.FC<{ message: Message; onVote: (msgId: string, optionId: string) => void }> = ({ message, onVote }) => {
    const { design } = useDesign();
    if (!message.pollData) return null;

    return (
        <div className="w-full min-w-[250px]">
            <p className="font-bold mb-2 text-sm opacity-90">{message.pollData.question}</p>
            <div className="space-y-2">
                {message.pollData.options.map(opt => {
                    const percentage = message.pollData!.totalVotes > 0 ? (opt.votes / message.pollData!.totalVotes) * 100 : 0;
                    const isSelected = message.pollData?.userVotedOptionId === opt.id;
                    
                    return (
                        <button 
                            key={opt.id} 
                            onClick={() => onVote(message.id, opt.id)}
                            disabled={!!message.pollData?.userVotedOptionId}
                            className={`relative w-full text-left p-2 rounded-md border overflow-hidden transition-all ${isSelected ? 'border-[var(--color-primary)]' : 'border-[var(--color-foreground)]/20 hover:bg-[var(--color-foreground)]/5'}`}
                        >
                            {/* Progress Bar Background */}
                            <div 
                                className={`absolute top-0 bottom-0 left-0 transition-all duration-500 opacity-20 ${isSelected ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-foreground)]'}`}
                                style={{ width: `${percentage}%` }}
                            />
                            
                            <div className="relative flex justify-between items-center text-xs font-bold z-10">
                                <span>{opt.text}</span>
                                <span>{percentage.toFixed(0)}%</span>
                            </div>
                        </button>
                    );
                })}
            </div>
            <p className="text-[10px] text-right mt-1 opacity-60">{message.pollData.totalVotes} votes</p>
        </div>
    );
};

const ReactionPicker: React.FC<{ onSelect: (emoji: string) => void; onClose: () => void }> = ({ onSelect, onClose }) => {
    const reactions = ['👍', '❤️', '😂', '😮', '😡', '🙏'];
    return (
        <div className="absolute bottom-full left-0 mb-2 bg-[var(--color-background)] border border-[var(--color-foreground)]/20 rounded-full shadow-lg p-1 flex gap-1 z-20 animate-pop-in">
            {reactions.map(r => (
                <button key={r} onClick={() => { onSelect(r); onClose(); }} className="hover:scale-125 transition-transform p-1 text-lg">
                    {r}
                </button>
            ))}
        </div>
    );
};

const MessageBubble: React.FC<{ message: Message; onVote: (msgId: string, optionId: string) => void; onReact: (msgId: string, emoji: string) => void; onLoadImage?: () => void }> = ({ message, onVote, onReact, onLoadImage }) => {
    const { design } = useDesign();
    const [showReactions, setShowReactions] = useState(false);
    const isMe = message.isMe;
    const isBot = message.sender === 'TransitBot';

    const getBubbleClasses = () => {
        const base = "max-w-[85%] p-3 rounded-2xl relative text-sm group";
        if (message.type === 'system') return "w-full text-center text-[10px] font-bold uppercase tracking-widest opacity-60 my-2 bg-[var(--color-secondary)]/10 py-1 rounded";
        
        // Own Message
        if (isMe) {
            switch(design) {
                case DesignStyle.NEUBRUTALISM: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] border-2 border-black shadow-[2px_2px_0px_black] rounded-tr-none`;
                case DesignStyle.CYBERPUNK: return `${base} bg-[var(--color-primary)] text-black border border-[var(--color-primary)] shadow-[0_0_5px_var(--color-primary)] rounded-none mr-2`;
                default: return `${base} bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-br-none`;
            }
        } 
        // Bot Message
        else if (isBot) {
             return `${base} bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-bl-none shadow-md border-none`;
        }
        // Other Message
        else {
            switch(design) {
                case DesignStyle.NEUBRUTALISM: return `${base} bg-white text-black border-2 border-black shadow-[2px_2px_0px_black] rounded-tl-none`;
                case DesignStyle.CYBERPUNK: return `${base} bg-black border border-[var(--color-secondary)] text-[var(--color-secondary)] rounded-none ml-2`;
                default: return `${base} bg-[var(--color-secondary)]/20 text-[var(--color-foreground)] rounded-bl-none`;
            }
        }
    };

    if (message.type === 'system') {
        return <div className="flex justify-center"><div className={getBubbleClasses()}>{message.content}</div></div>;
    }

    return (
        <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} mb-3 animate-fade-in-up relative`}>
            {!isMe && (
                <span className="text-[10px] font-bold opacity-60 ml-1 mb-1 flex items-center gap-1">
                    {isBot && <BotIcon />} {message.sender}
                </span>
            )}
            
            <div 
                className={getBubbleClasses()}
                onMouseEnter={() => setShowReactions(true)}
                onMouseLeave={() => setShowReactions(false)}
            >
                {/* Reaction Picker on Hover */}
                {showReactions && !isMe && (
                    <ReactionPicker onSelect={(emoji) => onReact(message.id, emoji)} onClose={() => setShowReactions(false)} />
                )}

                {message.type === 'text' && <p>{message.content}</p>}
                
                {message.type === 'image' && (
                    <div className="rounded-lg overflow-hidden mb-1">
                        <img src={message.content} alt="Shared" className="max-w-full h-auto object-cover" onLoad={onLoadImage} />
                    </div>
                )}
                
                {message.type === 'audio' && (
                    <div className="flex items-center gap-2 min-w-[120px]">
                        <button className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">▶</button>
                        <div className="h-1 flex-grow bg-current/20 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 bg-current"></div>
                        </div>
                        <span className="text-[10px] font-mono">{message.audioDuration}</span>
                    </div>
                )}

                {message.type === 'poll' && <PollBubble message={message} onVote={onVote} />}
                
                <div className="flex justify-between items-end mt-1 gap-2">
                    {/* Reactions Display */}
                    {message.reactions && Object.keys(message.reactions).length > 0 && (
                        <div className="flex gap-1 bg-black/10 rounded-full px-1.5 py-0.5 -mb-2 backdrop-blur-sm">
                            {Object.entries(message.reactions).map(([emoji, count]) => (
                                <span key={emoji} className="text-[10px]">{emoji} {(count as number) > 1 ? count : ''}</span>
                            ))}
                        </div>
                    )}
                    <span className="text-[9px] opacity-60 font-mono ml-auto">{message.timestamp}</span>
                </div>
            </div>
        </div>
    );
};

const CreatePollModal: React.FC<{ isOpen: boolean; onClose: () => void; onCreate: (q: string, opts: string[]) => void }> = ({ isOpen, onClose, onCreate }) => {
    const { design } = useDesign();
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState(['', '']);

    if (!isOpen) return null;

    const handleCreate = () => {
        const validOptions = options.filter(o => o.trim() !== '');
        if (question.trim() && validOptions.length >= 2) {
            onCreate(question, validOptions);
            setQuestion('');
            setOptions(['', '']);
            onClose();
        }
    };

    const modalStyle = design === DesignStyle.NEUBRUTALISM 
        ? "bg-[var(--color-background)] border-4 border-black shadow-[8px_8px_0px_black]" 
        : "bg-[var(--color-background)] rounded-2xl shadow-2xl border border-[var(--color-foreground)]/10";

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[5000] p-4" onClick={onClose}>
            <div className={`${modalStyle} w-full max-w-sm p-6`} onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-black mb-4 uppercase">Create Poll</h3>
                <input 
                    className="w-full p-2 mb-4 bg-transparent border-b-2 border-[var(--color-foreground)]/20 focus:border-[var(--color-primary)] outline-none font-bold"
                    placeholder="Ask a question..."
                    value={question}
                    onChange={e => setQuestion(e.target.value)}
                />
                <div className="space-y-2 mb-4">
                    {options.map((opt, idx) => (
                        <input 
                            key={idx}
                            className="w-full p-2 bg-[var(--color-secondary)]/10 rounded border border-transparent focus:border-[var(--color-primary)] outline-none text-sm"
                            placeholder={`Option ${idx + 1}`}
                            value={opt}
                            onChange={e => {
                                const newOpts = [...options];
                                newOpts[idx] = e.target.value;
                                setOptions(newOpts);
                            }}
                        />
                    ))}
                    {options.length < 4 && (
                        <button onClick={() => setOptions([...options, ''])} className="text-xs font-bold text-[var(--color-primary)]">+ Add Option</button>
                    )}
                </div>
                <div className="flex gap-2">
                    <BrutalistButton onClick={onClose} className="flex-1 !bg-transparent !border-[var(--color-foreground)] !text-[var(--color-foreground)]">Cancel</BrutalistButton>
                    <BrutalistButton onClick={handleCreate} className="flex-1">Post Poll</BrutalistButton>
                </div>
            </div>
        </div>
    );
};

export const ChatView: React.FC = () => {
    const { design } = useDesign();
    const [activeChannel, setActiveChannel] = useState<ChatChannel | null>(null);
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputText, setInputText] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [isPollModalOpen, setIsPollModalOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [smartReplies, setSmartReplies] = useState<string[]>([]);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Filter Channels based on search
    const filteredChannels = useMemo(() => {
        if (!searchQuery) return mockChannels;
        return mockChannels.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [searchQuery]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, activeChannel, isTyping]);

    // Update Smart Replies when messages change (last message from others)
    useEffect(() => {
        if (messages.length > 0) {
            const lastMsg = messages[messages.length - 1];
            if (!lastMsg.isMe && lastMsg.type === 'text' && lastMsg.content) {
                // Call AI for smart replies
                getSmartReplies(lastMsg.content).then(setSmartReplies);
            }
        }
    }, [messages]);

    // Simulate incoming messages
    useEffect(() => {
        if (!activeChannel) return;
        const interval = setInterval(() => {
            if (Math.random() > 0.9) {
                const newMsg: Message = {
                    id: Date.now().toString(),
                    sender: 'User' + Math.floor(Math.random() * 100),
                    isMe: false,
                    type: 'text',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    content: ['Bus is delayed by 5 mins.', 'Checker at next stop!', 'Can someone hold the door?', 'Heavy rain here.'][Math.floor(Math.random() * 4)]
                };
                setMessages(prev => [...prev, newMsg]);
            }
        }, 8000);
        return () => clearInterval(interval);
    }, [activeChannel]);

    const handleSendMessage = async (overrideText?: string) => {
        const textToSend = overrideText || inputText;
        if (!textToSend.trim()) return;

        const newMsg: Message = {
            id: Date.now().toString(),
            sender: 'You',
            isMe: true,
            type: 'text',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            content: textToSend
        };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');
        setSmartReplies([]);

        // AI Response Logic
        if (textToSend.includes('?') || textToSend.toLowerCase().includes('bot') || textToSend.toLowerCase().includes('status')) {
            setIsTyping(true);
            try {
                const aiReply = await getChatReply(messages.concat(newMsg), activeChannel?.name || 'Bus Chat');
                
                setTimeout(() => {
                    const botMsg: Message = {
                        id: 'bot-' + Date.now(),
                        sender: 'TransitBot',
                        isMe: false,
                        type: 'text',
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        content: aiReply
                    };
                    setMessages(prev => [...prev, botMsg]);
                    setIsTyping(false);
                }, 1500); // Artificial delay for realism
            } catch (e) {
                setIsTyping(false);
            }
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (ev.target?.result) {
                    const newMsg: Message = {
                        id: Date.now().toString(),
                        sender: 'You',
                        isMe: true,
                        type: 'image',
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        content: ev.target.result as string
                    };
                    setMessages(prev => [...prev, newMsg]);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleJoinDynamicChannel = () => {
        const newChannel: ChatChannel = {
            id: `temp-${Date.now()}`,
            name: searchQuery,
            type: searchQuery.match(/\d/) ? 'bus' : 'stop',
            participants: 1
        };
        setActiveChannel(newChannel);
        setMessages([{ id: 'sys-new', sender: 'System', isMe: false, type: 'system', timestamp: 'Now', content: `You started the "${searchQuery}" channel.` }]);
        setSearchQuery('');
    };

    const handleCreatePoll = (question: string, options: string[]) => {
        const newMsg: Message = {
            id: Date.now().toString(),
            sender: 'You',
            isMe: true,
            type: 'poll',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            pollData: {
                question,
                options: options.map((t, i) => ({ id: `o${i}`, text: t, votes: 0 })),
                totalVotes: 0
            }
        };
        setMessages(prev => [...prev, newMsg]);
    };

    const handleVote = (msgId: string, optionId: string) => {
        setMessages(messages.map(m => {
            if (m.id === msgId && m.pollData && !m.pollData.userVotedOptionId) {
                return {
                    ...m,
                    pollData: {
                        ...m.pollData,
                        userVotedOptionId: optionId,
                        totalVotes: m.pollData.totalVotes + 1,
                        options: m.pollData.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o)
                    }
                };
            }
            return m;
        }));
    };

    const handleReaction = (msgId: string, emoji: string) => {
        setMessages(messages.map(m => {
            if (m.id === msgId) {
                const currentReactions = m.reactions || {};
                return {
                    ...m,
                    reactions: {
                        ...currentReactions,
                        [emoji]: (currentReactions[emoji] || 0) + 1
                    }
                };
            }
            return m;
        }));
    };

    // --- Channel Selection View ---
    if (!activeChannel) {
        return (
            <div className="flex-grow flex flex-col p-4 bg-[var(--color-background)] overflow-y-auto">
                <div className="mb-6 text-center">
                    <h1 className="text-3xl font-black text-[var(--color-foreground)] font-vt323 uppercase">Transit Talk</h1>
                    <p className="text-[var(--color-foreground)]/70 text-sm">Join the conversation. Real-time updates.</p>
                </div>

                <div className="mb-6 relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-foreground)]/50">
                        <SearchIcon />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search Bus No. or Stop..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all ${design === DesignStyle.NEUBRUTALISM ? 'bg-white border-2 border-black shadow-[4px_4px_0_black]' : 'bg-[var(--color-secondary)]/20 focus:bg-[var(--color-secondary)]/30'}`}
                    />
                </div>

                <div className="space-y-3 pb-20">
                    {filteredChannels.length > 0 ? filteredChannels.map(channel => (
                        <div 
                            key={channel.id}
                            onClick={() => { setActiveChannel(channel); setMessages(initialMessages); }}
                            className={`p-4 cursor-pointer transition-all hover:scale-[1.01] flex justify-between items-center ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black shadow-[4px_4px_0_black] bg-white text-black' : 'bg-[var(--color-secondary)]/30 rounded-xl border border-[var(--color-foreground)]/10'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-xl ${channel.type === 'bus' ? 'bg-yellow-400 text-black' : 'bg-blue-400 text-white'}`}>
                                    {channel.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg leading-none">{channel.name}</h3>
                                    <p className="text-xs opacity-60 mt-1 uppercase tracking-wider">{channel.type === 'bus' ? 'Route Channel' : 'Stop Channel'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 font-bold text-sm opacity-70">
                                <UsersIcon /> {channel.participants}
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-8">
                            <p className="mb-4 opacity-60">No active channels found for "{searchQuery}"</p>
                            <BrutalistButton onClick={handleJoinDynamicChannel} className="mx-auto">
                                Start "{searchQuery}" Channel
                            </BrutalistButton>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // --- Chat Room View ---
    return (
        <div className="flex flex-col h-full bg-[var(--color-background)] relative">
            
            {/* Header */}
            <div className={`p-4 flex flex-col gap-2 border-b-2 border-[var(--color-foreground)]/10 bg-[var(--color-background)] z-10 shadow-sm`}>
                <div className="flex items-center gap-3">
                    <button onClick={() => { setActiveChannel(null); setSearchQuery(''); }} className="p-1 hover:bg-[var(--color-secondary)]/20 rounded"><ChevronLeftIcon /></button>
                    <div className="flex-grow">
                        <h2 className="font-black text-lg leading-none">{activeChannel.name}</h2>
                        <p className="text-xs opacity-60 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> {activeChannel.participants} Online</p>
                    </div>
                </div>
                
                {/* Pinned Message */}
                {activeChannel.pinnedMessage && (
                    <div className={`text-xs p-2 flex items-center gap-2 font-bold ${design === DesignStyle.NEUBRUTALISM ? 'bg-yellow-300 text-black border border-black' : 'bg-yellow-500/10 text-yellow-600 rounded-md'}`}>
                        <PinIcon />
                        {activeChannel.pinnedMessage}
                    </div>
                )}
            </div>

            {/* Messages Area */}
            <div className="flex-grow overflow-y-auto p-4 custom-scrollbar">
                {messages.map(msg => (
                    <MessageBubble 
                        key={msg.id} 
                        message={msg} 
                        onVote={handleVote} 
                        onReact={handleReaction} 
                        onLoadImage={() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" })}
                    />
                ))}
                
                {isTyping && (
                    <div className="flex items-center gap-2 text-xs opacity-50 p-2">
                        <span className="animate-bounce">●</span>
                        <span className="animate-bounce delay-100">●</span>
                        <span className="animate-bounce delay-200">●</span>
                        <span>TransitBot is typing...</span>
                    </div>
                )}
                
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-[var(--color-foreground)]/10 bg-[var(--color-background)]">
                {/* Smart Chips */}
                {smartReplies.length > 0 && (
                    <div className="flex gap-2 mb-2 overflow-x-auto pb-1 no-scrollbar">
                        {smartReplies.map(reply => (
                            <button 
                                key={reply} 
                                onClick={() => handleSendMessage(reply)} 
                                className="text-[10px] font-bold px-3 py-1 rounded-full border border-[var(--color-primary)]/50 text-[var(--color-primary)] whitespace-nowrap hover:bg-[var(--color-primary)]/10 animate-fade-in-up"
                            >
                                {reply}
                            </button>
                        ))}
                    </div>
                )}

                <div className={`flex items-center gap-2 p-2 rounded-xl ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-black' : 'bg-[var(--color-secondary)]/20'}`}>
                    <button onClick={() => setIsPollModalOpen(true)} className="p-2 text-[var(--color-primary)] hover:bg-[var(--color-background)] rounded-full transition-colors"><PollIcon /></button>
                    
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 text-[var(--color-foreground)]/60 hover:text-[var(--color-primary)] hover:bg-[var(--color-background)] rounded-full transition-colors"><CameraIcon /></button>
                    <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
                    
                    <input 
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type a message..."
                        className="flex-grow bg-transparent outline-none font-medium placeholder:text-[var(--color-foreground)]/40"
                    />
                    
                    {inputText ? (
                        <button onClick={() => handleSendMessage()} className="p-2 bg-[var(--color-primary)] text-[var(--color-text-on-primary)] rounded-full shadow-md hover:scale-105 transition-transform"><SendIcon /></button>
                    ) : (
                        <button className="p-2 text-[var(--color-foreground)]/60 hover:text-[var(--color-primary)] hover:bg-[var(--color-background)] rounded-full transition-colors"><MicIcon /></button>
                    )}
                </div>
            </div>

            <CreatePollModal isOpen={isPollModalOpen} onClose={() => setIsPollModalOpen(false)} onCreate={handleCreatePoll} />
        </div>
    );
};
