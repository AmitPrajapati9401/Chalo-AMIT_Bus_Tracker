
import React, { useState, useRef } from 'react';
import { UserProfile, Contact, DesignStyle } from '../types';
import { useDesign } from '../contexts/DesignContext';
import { BrutalistButton } from './BrutalistButton';

// --- Icons ---
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const ActivityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const BriefcaseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
const QRIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ userProfile, onUpdateProfile }) => {
  const { design } = useDesign();
  const [isEditing, setIsEditing] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [editData, setEditData] = useState<UserProfile>(userProfile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onUpdateProfile(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(userProfile);
    setIsEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if(e.target.files && e.target.files[0]) {
          const reader = new FileReader();
          reader.onload = (ev) => {
              if(ev.target?.result) {
                  setEditData(prev => ({ ...prev, avatarUrl: ev.target!.result as string }));
                  if (!isEditing) {
                      onUpdateProfile({ ...userProfile, avatarUrl: ev.target!.result as string });
                  }
              }
          }
          reader.readAsDataURL(e.target.files[0]);
      }
  }

  const handleAddContact = () => {
    const newContact: Contact = {
      id: Date.now().toString(),
      name: 'New Contact',
      phone: ''
    };
    onUpdateProfile({
        ...userProfile,
        contacts: [...userProfile.contacts, newContact]
    });
  };

  const handleDeleteContact = (id: string) => {
    onUpdateProfile({
        ...userProfile,
        contacts: userProfile.contacts.filter(c => c.id !== id)
    });
  };

  const handleContactChange = (id: string, field: keyof Contact, value: string) => {
    onUpdateProfile({
        ...userProfile,
        contacts: userProfile.contacts.map(c => c.id === id ? { ...c, [field]: value } : c)
    });
  };

  const handleExportData = () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userProfile));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "chalo_amit_profile.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
  }

  const handleDeleteAccount = () => {
      if(confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
          alert("Account deletion request sent.");
      }
  }

  const getCardClasses = () => {
    const base = "p-6 transition-all duration-300 relative";
    switch (design) {
        case DesignStyle.FLAT: return `${base} bg-[var(--color-background)] rounded-xl border border-[var(--color-foreground)]/10`;
        case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-secondary)]/20 rounded-[2rem] shadow-sm`;
        case DesignStyle.GLASSMORPHISM: return `${base} bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg`;
        case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-xl shadow-sm`;
        case DesignStyle.CYBERPUNK: return `${base} bg-black/60 border border-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]`;
        case DesignStyle.NEUBRUTALISM: default: return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)] shadow-[8px_8px_0px_var(--color-foreground)]`;
    }
  };

  const getAvatarContainerClasses = () => {
    const base = "w-32 h-32 rounded-full flex items-center justify-center text-5xl font-black mb-4 overflow-hidden transition-all relative group cursor-pointer border-4";
    const borderClass = design === DesignStyle.NEUBRUTALISM ? "border-[var(--color-foreground)]" : "border-[var(--color-primary)]";
    switch (design) {
        case DesignStyle.CYBERPUNK: return `${base} bg-black ${borderClass} text-[var(--color-primary)] rounded-none shadow-[0_0_15px_var(--color-primary)]`;
        default: return `${base} bg-[var(--color-secondary)]/30 text-[var(--color-foreground)] ${borderClass} shadow-md`;
    }
  };

  const getStatCardClasses = () => {
    const base = "p-4 text-center flex flex-col items-center justify-center gap-1 transition-all";
    switch (design) {
        case DesignStyle.FLAT: return `${base} bg-[var(--color-secondary)]/30 rounded-lg hover:bg-[var(--color-secondary)]/50`;
        case DesignStyle.MATERIAL3: return `${base} bg-[var(--color-background)] rounded-2xl shadow-sm hover:shadow-md`;
        case DesignStyle.GLASSMORPHISM: return `${base} bg-white/5 border border-white/10 rounded-xl hover:bg-white/10`;
        case DesignStyle.GHIBLI: return `${base} bg-[var(--color-background)]/50 border border-[var(--color-secondary)]/50 rounded-lg`;
        case DesignStyle.CYBERPUNK: return `${base} bg-black/40 border border-[var(--color-primary)]/50 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10`;
        case DesignStyle.NEUBRUTALISM: default: return `${base} border-2 border-[var(--color-foreground)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-on-primary)]`;
    }
  };

  const getInputClasses = () => {
      const base = "w-full p-3 bg-[var(--color-background)] border-2 border-[var(--color-foreground)]/20 rounded-lg focus:border-[var(--color-primary)] focus:outline-none transition-colors font-medium";
      if(design === DesignStyle.CYBERPUNK) return `${base} bg-black border-[var(--color-primary)] text-[var(--color-primary)] font-vt323`;
      return base;
  }

  const sectionTitleClass = `text-xl font-black uppercase tracking-widest text-[var(--color-foreground)] mb-4 flex items-center gap-2 ${design === DesignStyle.CYBERPUNK || design === DesignStyle.NEUBRUTALISM ? 'font-vt323 border-b-2 border-[var(--color-foreground)]/20 pb-2' : 'font-sans opacity-80'}`;

  return (
    <div className="w-full max-w-3xl mx-auto p-4 md:p-6 flex flex-col gap-6 overflow-y-auto h-full">
      
      {/* 1. Header / Identity Section */}
      <section className={`${getCardClasses()} flex flex-col items-center text-center`}>
        <div className="absolute top-4 right-4">
            <button onClick={() => setShowQR(true)} className="p-2 bg-[var(--color-background)]/50 rounded-full hover:bg-[var(--color-secondary)] transition-colors text-[var(--color-foreground)]">
                <QRIcon />
            </button>
        </div>

        <div className="relative">
            <div className={getAvatarContainerClasses()} onClick={() => fileInputRef.current?.click()}>
                {userProfile.avatarUrl ? (
                    <img src={userProfile.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    userProfile.name.charAt(0).toUpperCase()
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <CameraIcon />
                </div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
        </div>
        
        <div className="flex flex-col items-center gap-1 mb-4">
            <h1 className={`text-3xl font-black text-[var(--color-foreground)] ${design === DesignStyle.CYBERPUNK ? 'font-vt323' : ''}`}>{userProfile.name}</h1>
            <p className="text-sm text-[var(--color-foreground)]/70">{userProfile.email || 'No email provided'}</p>
            
            {userProfile.bio && (
                <p className="text-sm text-[var(--color-foreground)]/80 italic mt-1 max-w-md">
                    "{userProfile.bio}"
                </p>
            )}

            <div className="flex items-center gap-1 text-sm text-[var(--color-foreground)]/60 font-bold mt-1">
                <MapPinIcon />
                <span>{userProfile.location || 'Mumbai, India'}</span>
            </div>
        </div>
        
        <BrutalistButton onClick={() => setIsEditing(true)} className="!py-2 !px-8 !text-sm !rounded-full">
            Edit Profile
        </BrutalistButton>

        {/* Quick Info Grid */}
        <div className="flex gap-3 mt-6 justify-center flex-wrap">
          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)] text-[var(--color-foreground)]' : 'bg-[var(--color-secondary)]/30 text-[var(--color-foreground)] rounded-full'}`}>
            Level {userProfile.level}
          </span>
          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)] text-[var(--color-foreground)]' : 'bg-[var(--color-secondary)]/30 text-[var(--color-foreground)] rounded-full'}`}>
            {userProfile.points} Points
          </span>
          {userProfile.gender && userProfile.gender !== 'Prefer not to say' && (
              <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)] text-[var(--color-foreground)]' : 'bg-[var(--color-secondary)]/30 text-[var(--color-foreground)] rounded-full'}`}>
                {userProfile.gender}
              </span>
          )}
          {userProfile.dateOfBirth && (
              <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${design === DesignStyle.NEUBRUTALISM ? 'border-2 border-[var(--color-foreground)] text-[var(--color-foreground)]' : 'bg-[var(--color-secondary)]/30 text-[var(--color-foreground)] rounded-full'}`}>
                🎂 {new Date(userProfile.dateOfBirth).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
          )}
        </div>
      </section>

      {/* 2. Addresses Section */}
      <section className={getCardClasses()}>
        <h2 className={sectionTitleClass}>Saved Places</h2>
        <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border-2 border-[var(--color-foreground)]/10 rounded-xl bg-[var(--color-background)]">
                <div className="p-3 bg-[var(--color-secondary)]/20 rounded-full text-[var(--color-primary)]"><HomeIcon /></div>
                <div className="flex-grow">
                    <p className="font-bold text-[var(--color-foreground)] uppercase text-xs tracking-wider">Home</p>
                    <p className="text-[var(--color-foreground)] opacity-80 font-medium truncate">{userProfile.homeAddress || "Not Set"}</p>
                </div>
                <BrutalistButton onClick={() => setIsEditing(true)} className="!px-3 !py-1 !text-xs !bg-transparent !text-[var(--color-primary)] !border-[var(--color-primary)]">Edit</BrutalistButton>
            </div>
            <div className="flex items-center gap-4 p-4 border-2 border-[var(--color-foreground)]/10 rounded-xl bg-[var(--color-background)]">
                <div className="p-3 bg-[var(--color-secondary)]/20 rounded-full text-[var(--color-primary)]"><BriefcaseIcon /></div>
                <div className="flex-grow">
                    <p className="font-bold text-[var(--color-foreground)] uppercase text-xs tracking-wider">Work</p>
                    <p className="text-[var(--color-foreground)] opacity-80 font-medium truncate">{userProfile.workAddress || "Not Set"}</p>
                </div>
                <BrutalistButton onClick={() => setIsEditing(true)} className="!px-3 !py-1 !text-xs !bg-transparent !text-[var(--color-primary)] !border-[var(--color-primary)]">Edit</BrutalistButton>
            </div>
        </div>
      </section>

      {/* 3. Detailed Stats Section */}
      <section className={getCardClasses()}>
        <h2 className={sectionTitleClass}><ActivityIcon /> Travel Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className={getStatCardClasses()}>
                <p className={`text-xl md:text-2xl font-black ${design === DesignStyle.CYBERPUNK ? 'font-vt323' : ''}`}>{userProfile.totalDistance}</p>
                <p className="text-[10px] md:text-xs font-bold uppercase opacity-60">km Traveled</p>
            </div>
            <div className={getStatCardClasses()}>
                <p className={`text-xl md:text-2xl font-black ${design === DesignStyle.CYBERPUNK ? 'font-vt323' : ''}`}>{userProfile.mostUsedRoute}</p>
                <p className="text-[10px] md:text-xs font-bold uppercase opacity-60">Fav Route</p>
            </div>
            <div className={getStatCardClasses()}>
                <p className={`text-xl md:text-2xl font-black ${design === DesignStyle.CYBERPUNK ? 'font-vt323' : ''}`}>{userProfile.dailyStreak}</p>
                <p className="text-[10px] md:text-xs font-bold uppercase opacity-60">Day Streak</p>
            </div>
            <div className={getStatCardClasses()}>
                <p className={`text-xl md:text-2xl font-black ${design === DesignStyle.CYBERPUNK ? 'font-vt323' : ''}`}>{userProfile.steps.toLocaleString()}</p>
                <p className="text-[10px] md:text-xs font-bold uppercase opacity-60">Total Steps</p>
            </div>
        </div>
      </section>

      {/* 4. Emergency Contacts Section */}
      <section className={getCardClasses()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={`${sectionTitleClass} !mb-0 !border-none !pb-0`}><ShieldIcon /> Emergency Contacts</h2>
          <BrutalistButton onClick={handleAddContact} className="!py-1 !px-3 !text-xs flex items-center gap-1 !rounded-full"><PlusIcon /> Add</BrutalistButton>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {userProfile.contacts.map((contact) => (
            <div key={contact.id} className="p-4 bg-[var(--color-secondary)]/10 border-2 border-[var(--color-foreground)]/10 rounded-xl relative group">
                <input value={contact.name} onChange={(e) => handleContactChange(contact.id, 'name', e.target.value)} placeholder="Name" className="bg-transparent font-bold w-full mb-2 focus:outline-none focus:border-b-2 border-[var(--color-primary)]" />
                <input value={contact.phone} onChange={(e) => handleContactChange(contact.id, 'phone', e.target.value)} placeholder="Phone" className="bg-transparent font-mono text-sm w-full focus:outline-none focus:border-b-2 border-[var(--color-primary)]" />
                <button onClick={() => handleDeleteContact(contact.id)} className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-600"><XIcon /></button>
            </div>
          ))}
          {userProfile.contacts.length === 0 && <div className="col-span-full text-center py-8 px-4 border-2 border-dashed border-[var(--color-foreground)]/10 rounded-xl"><p className="text-[var(--color-foreground)]/50 italic text-sm">No emergency contacts added yet.</p></div>}
        </div>
      </section>

      {/* 5. Data Management */}
      <section className={getCardClasses()}>
        <h2 className={sectionTitleClass}>Data Management</h2>
        <div className="flex justify-between items-center p-3 hover:bg-[var(--color-secondary)]/10 rounded-xl transition-colors">
            <div><p className="font-bold text-[var(--color-foreground)]">Export Data</p><p className="text-xs text-[var(--color-foreground)]/60">Download your profile data.</p></div>
            <BrutalistButton onClick={handleExportData} className="!px-3 !py-2 !rounded-lg"><DownloadIcon /></BrutalistButton>
        </div>
        <div className="h-px bg-[var(--color-foreground)]/10 my-2"></div>
        <div className="flex justify-between items-center p-3 hover:bg-red-500/5 rounded-xl transition-colors">
            <div><p className="font-bold text-red-600">Delete Account</p><p className="text-xs text-[var(--color-foreground)]/60">Permanently remove data.</p></div>
            <BrutalistButton onClick={handleDeleteAccount} className="!px-3 !py-2 !bg-red-500/10 !text-red-600 !border-red-500/50 hover:!bg-red-500 hover:!text-white !rounded-lg"><TrashIcon /></BrutalistButton>
        </div>
      </section>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/80 z-[5000] flex items-center justify-center p-4 backdrop-blur-sm" onClick={handleCancel}>
            <div className={`${getCardClasses()} w-full max-w-2xl max-h-[90vh] overflow-y-auto !p-0 bg-[var(--color-background)]`} onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-[var(--color-foreground)]/10 flex justify-between items-center sticky top-0 bg-[var(--color-background)] z-10">
                    <h2 className="text-2xl font-black uppercase font-vt323 text-[var(--color-primary)]">Edit Profile</h2>
                    <button onClick={handleCancel} className="text-[var(--color-foreground)] hover:text-[var(--color-primary)]"><XIcon/></button>
                </div>
                
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 flex flex-col items-center mb-4">
                         <div className={getAvatarContainerClasses()} onClick={() => fileInputRef.current?.click()}>
                            {editData.avatarUrl ? (
                                <img src={editData.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                editData.name.charAt(0).toUpperCase()
                            )}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"><CameraIcon /></div>
                        </div>
                        <BrutalistButton onClick={() => fileInputRef.current?.click()} className="!py-1 !px-4 !text-xs !rounded-full mt-2">Change Photo</BrutalistButton>
                    </div>

                    <div className="col-span-2"><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Full Name</label><input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} className={getInputClasses()} /></div>
                    <div className="col-span-2"><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Email</label><input value={editData.email || ''} onChange={e => setEditData({...editData, email: e.target.value})} className={getInputClasses()} /></div>
                    <div className="col-span-2"><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Bio</label><textarea value={editData.bio || ''} onChange={e => setEditData({...editData, bio: e.target.value})} className={getInputClasses()} rows={2} /></div>
                    <div><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Date of Birth</label><input type="date" value={editData.dateOfBirth || ''} onChange={e => setEditData({...editData, dateOfBirth: e.target.value})} className={getInputClasses()} /></div>
                    <div><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Gender</label><select value={editData.gender || 'Prefer not to say'} onChange={e => setEditData({...editData, gender: e.target.value as any})} className={getInputClasses()}><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option><option value="Prefer not to say">Prefer not to say</option></select></div>
                    <div className="col-span-2 border-t border-dashed border-[var(--color-foreground)]/30 my-2"></div>
                    <div className="col-span-2"><h3 className="font-bold mb-2 text-lg">Addresses</h3></div>
                    <div className="col-span-2"><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Home Address</label><input value={editData.homeAddress || ''} onChange={e => setEditData({...editData, homeAddress: e.target.value})} className={getInputClasses()} placeholder="Enter Home Address" /></div>
                    <div className="col-span-2"><label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Work Address</label><input value={editData.workAddress || ''} onChange={e => setEditData({...editData, workAddress: e.target.value})} className={getInputClasses()} placeholder="Enter Work Address" /></div>
                </div>

                <div className="p-6 border-t border-[var(--color-foreground)]/10 flex gap-3 bg-[var(--color-background)] sticky bottom-0 z-10">
                    <BrutalistButton onClick={handleCancel} className="flex-1 !bg-transparent !text-[var(--color-foreground)] !border-[var(--color-foreground)]">Cancel</BrutalistButton>
                    <BrutalistButton onClick={handleSave} className="flex-1">Save Changes</BrutalistButton>
                </div>
            </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQR && (
          <div className="fixed inset-0 bg-black/80 z-[5000] flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setShowQR(false)}>
              <div className="bg-white p-8 rounded-3xl max-w-sm w-full text-center shadow-2xl animate-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
                  <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-gray-600">
                      {userProfile.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="text-2xl font-black text-black mb-1">{userProfile.name}</h3>
                  <p className="text-gray-500 text-sm mb-6">Scan to share contact</p>
                  
                  <div className="w-48 h-48 bg-black mx-auto mb-6 flex items-center justify-center text-white">
                      [QR CODE PLACEHOLDER]
                  </div>
                  
                  <BrutalistButton onClick={() => setShowQR(false)} className="w-full !bg-black !text-white !border-none !rounded-xl">Close</BrutalistButton>
              </div>
          </div>
      )}
    </div>
  );
}
