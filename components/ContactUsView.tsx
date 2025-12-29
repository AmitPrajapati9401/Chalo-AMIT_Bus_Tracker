import React from 'react';
import { useDesign } from '../contexts/DesignContext';
import { DesignStyle } from '../types';

// SVG Icons
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.024 11.024 0 005.462 5.462l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
);

const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
    </svg>
);

const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);


const ContactItem: React.FC<{ icon: React.ReactNode; href?: string; children: React.ReactNode; }> = ({ icon, href, children }) => (
    <a href={href} className="flex items-start gap-4 py-2 text-[var(--color-foreground)]/80 hover:text-[var(--color-primary)] transition-colors group">
        <span className="mt-1 text-[var(--color-foreground)]/60 group-hover:text-[var(--color-primary)] transition-colors">{icon}</span>
        <div className="flex-1">{children}</div>
    </a>
);

const Section: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div className="py-4">
        <h2 className="text-xl font-bold text-[var(--color-foreground)] mb-2">{title}</h2>
        <div className="space-y-1">{children}</div>
    </div>
);

export const ContactUsView: React.FC = () => {
    const { design } = useDesign();

    const getContainerClasses = () => {
        const base = "w-full max-w-2xl mx-auto my-8 p-6";
        switch (design) {
            case DesignStyle.FLAT:
                return `${base} bg-[var(--color-background)] rounded-lg shadow-lg border border-[var(--color-foreground)]/10`;
            case DesignStyle.MATERIAL3:
                return `${base} bg-[var(--color-background)] rounded-3xl shadow-xl`;
            case DesignStyle.GLASSMORPHISM:
                return `${base} bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl`;
            case DesignStyle.GHIBLI:
                return `${base} bg-[var(--color-background)] border border-[var(--color-secondary)] rounded-2xl shadow-lg`;
            case DesignStyle.CYBERPUNK:
                return `${base} bg-black/50 border border-[var(--color-primary)] scanline-container`;
            default:
                return `${base} bg-[var(--color-background)] border-4 border-[var(--color-foreground)]`;
        }
    };

    const contactData = [
        {
            title: "General Bus Operation information",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "1800 22 7550", href: "tel:1800227550" },
            ]
        },
        {
            title: "Emergency & Accidents Traffic Control Room/Bus Control Room",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24137937", href: "tel:02224137937" },
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24143611", href: "tel:02224143611" },
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24184489", href: "tel:02224184489" },
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24146262 Ext.801", href: "tel:02224146262,801" },
            ]
        },
        {
            title: "Bus Operation Suggestion for Routes",
            items: [
                { type: 'email', icon: <EmailIcon />, text: "transport@bestundertaking.com", href: "mailto:transport@bestundertaking.com" },
            ]
        },
        {
            title: "Refund of Passenger Balance",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24183360", href: "tel:02224183360" },
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24157179", href: "tel:02224157179" },
                { type: 'email', icon: <EmailIcon />, text: "stcoffice.stcoffice@gmail.com", href: "mailto:stcoffice.stcoffice@gmail.com" },
                { type: 'location', icon: <LocationIcon />, text: "Sr. Administrative Manager (Ticket and Cash)\n1st floor,\nTraffic Administration Building,\nWadala Depot,\nMumbai 400 031,\nMaharashtra, India." },
            ]
        },
        {
            title: "Accident",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-2308 0791", href: "tel:02223080791" },
                { type: 'email', icon: <EmailIcon />, text: "claims@bestundertaking.com", href: "mailto:claims@bestundertaking.com" },
            ]
        },
        {
            title: "Accident Claims",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-2301 1222", href: "tel:02223011222" },
                { type: 'email', icon: <EmailIcon />, text: "claims@bestundertaking.com", href: "mailto:claims@bestundertaking.com" },
                { type: 'location', icon: <LocationIcon />, text: "2nd floor Mumbai Central Bus Depot,\nMumbai Central,\nMumbai Maharashtra,\nIndia." },
            ]
        },
        {
            title: "Lost Property Claims",
            items: [
                { type: 'phone', icon: <PhoneIcon />, text: "(022)-24128596", href: "tel:02224128596" },
                { type: 'email', icon: <EmailIcon />, text: "amtr@bestundertaking.com", href: "mailto:amtr@bestundertaking.com" },
                { type: 'location', icon: <LocationIcon />, text: "Senior Administrative Officer ( Traffic )\n2nd floor,\nTraffic Administration Building,\nWadala Depot,\nMumbai 400 031,\nMaharashtra, India." },
            ]
        }
    ];

    return (
        <div className="flex-grow overflow-y-auto">
            <div className={getContainerClasses()}>
                <h1 className="text-3xl font-black text-center text-[var(--color-primary)] mb-6 font-vt323">CONTACT US</h1>
                <div className="divide-y divide-[var(--color-foreground)]/20">
                    {contactData.map((section, index) => (
                        <Section key={index} title={section.title}>
                            {section.items.map((item, itemIndex) => (
                                <ContactItem key={itemIndex} icon={item.icon} href={item.href}>
                                    <span className="whitespace-pre-line">{item.text}</span>
                                </ContactItem>
                            ))}
                        </Section>
                    ))}
                </div>
            </div>
        </div>
    );
};