
import React, { useMemo, useRef, useEffect, useState } from 'react';
import { BrutalistButton } from './BrutalistButton';
import type { Bus, BusStop } from '../types';
import { ReportIssueModal } from './ReportIssueModal';
import { NapGuardOverlay } from './NapGuardOverlay';

interface DetailedTrackViewProps {
  bus: Bus;
  routePath: string[];
  busStops: BusStop[];
  onBack: () => void;
  onReportSubmit: (report: { type: string; message: string }) => void;
}

// --- SVG Icons for Info Cards ---
const StatusIcon: React.FC<{status: Bus['status']}> = ({status}) => (
    status === 'Delayed' ?
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
    :
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const NextStopIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const EtaIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const OccupancyIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const ShareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;

const RouteMap: React.FC<{bus: Bus, routePath: string[]}> = ({ bus, routePath }) => {
    const pathRef = useRef<SVGPathElement>(null);
    const [busPosition, setBusPosition] = useState({ x: 0, y: 0 });
    
    useEffect(() => {
        if (pathRef.current) {
            const path = pathRef.current;
            const pathLength = path.getTotalLength();
            
            const totalSegments = routePath.length > 1 ? routePath.length - 1 : 1;
            const currentSegment = bus.currentTargetIndex - 1;

            // Rough progress calculation
            const progress = Math.min(Math.max(currentSegment / totalSegments, 0), 1);
            
            const point = path.getPointAtLength(progress * pathLength);
            setBusPosition({ x: point.x, y: point.y });
        }
    }, [bus, routePath]);

    const stopCount = 6;
    const stopPositions = useMemo(() => {
        if (!pathRef.current) return [];
        const positions = [];
        const pathLength = pathRef.current.getTotalLength();
        for (let i = 0; i < stopCount; i++) {
            const progress = i / (stopCount - 1);
            positions.push(pathRef.current.getPointAtLength(progress * pathLength));
        }
        return positions;
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathRef.current, stopCount]);

    return (
        <div className="w-full h-full p-4 bg-[#e9e9e9]">
            <svg width="100%" height="100%" viewBox="0 0 380 140" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <path
                    ref={pathRef}
                    d="M 20 70 C 80 20, 120 120, 200 70 S 280 -20, 360 70"
                    stroke="var(--color-primary)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                />
                <path
                    d="M 20 70 C 80 20, 120 120, 200 70 S 280 -20, 360 70"
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5 5"
                    className="animate-road-dash"
                />

                {stopPositions.map((pos, index) => {
                    const isPassed = (index / (stopCount-1)) * (routePath.length - 1) < bus.currentTargetIndex;
                    return (
                        <g key={index}>
                            <circle cx={pos.x} cy={pos.y} r="8" fill={isPassed ? "var(--color-primary)" : "white"} stroke="var(--color-primary)" strokeWidth="2" />
                             <text x={pos.x} y={pos.y + 22} textAnchor="middle" fontSize="10" fill="var(--color-foreground)">STOP {index + 1}</text>
                        </g>
                    )
                })}

                <g transform={`translate(${busPosition.x - 15}, ${busPosition.y - 15})`} className="bus-animation">
                     <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 8.5h15.05c1.66 0 3.19.9 4.04 2.36.85 1.45.69 3.25-.43 4.54l-1.3 1.5M2 8.5v8.09c0 1.95 1.58 3.54 3.53 3.54h1.09M22 8.5l-1.78-.93a2.07 2.07 0 00-2.22.43l-2.73 3.56" opacity=".4"></path>
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.84 20.13a2.07 2.07 0 100-4.14 2.07 2.07 0 000 4.14zM4.62 20.13a2.07 2.07 0 100-4.14 2.07 2.07 0 000 4.14z"></path>
                    </svg>
                </g>
            </svg>
        </div>
    )
}

export const DetailedTrackView: React.FC<DetailedTrackViewProps> = ({ bus, routePath, busStops, onBack, onReportSubmit }) => {
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [isNapGuardOpen, setIsNapGuardOpen] = useState(false);

    const nextStopName = useMemo(() => {
        if(routePath.length > bus.currentTargetIndex) {
            const nextStopId = routePath[bus.currentTargetIndex];
            const stop = busStops.find(s => s.id === nextStopId);
            return stop ? stop.name : "Unknown Stop";
        }
        return "End of Line";
    }, [bus, routePath, busStops]);

    const infoCardClasses = "bg-gray-100 p-4 border-2 border-black flex flex-col items-center justify-center text-center space-y-1";

    const handleShare = () => {
        const text = `I'm tracking Bus ${bus.route}. Current Status: ${bus.status}, Next Stop: ${nextStopName}. ETA: ${bus.eta} mins.`;
        if (navigator.share) {
            navigator.share({
                title: 'My Bus Status',
                text: text,
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(text);
            alert("Status copied to clipboard!");
        }
    }

    return (
        <div className="p-4 bg-orange-400 flex-grow flex flex-col font-vt323">
            <header className="flex justify-between items-center text-black flex-wrap gap-2">
                <div>
                    <h2 className="text-4xl font-black">TRACKING: {bus.route}</h2>
                    <p className="text-xl">{bus.id}</p>
                </div>
                 <div className="flex gap-2">
                    <BrutalistButton onClick={handleShare} className="!bg-white !text-black hover:!bg-gray-200 !border-black !p-2" title="Share Status">
                        <ShareIcon />
                    </BrutalistButton>
                    <BrutalistButton onClick={() => setIsNapGuardOpen(true)} className="!bg-blue-900 !text-white hover:!bg-blue-800 !border-black !p-2" title="Sleep Mode">
                        <MoonIcon />
                    </BrutalistButton>
                    <BrutalistButton onClick={onBack} className="!bg-black !text-white hover:!bg-gray-800 !border-white">
                        &larr; BACK
                    </BrutalistButton>
                </div>
            </header>

            <div className="my-4 border-4 border-black flex-grow">
                <RouteMap bus={bus} routePath={routePath} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-black mb-4">
                <div className={infoCardClasses}>
                    <StatusIcon status={bus.status} />
                    <span className={`text-2xl font-bold ${bus.status === 'Delayed' ? 'text-red-500' : 'text-green-500'}`}>{bus.status.toUpperCase()}</span>
                    <span className="text-lg opacity-80">STATUS</span>
                </div>
                <div className={infoCardClasses}>
                    <NextStopIcon />
                    <span className="text-2xl font-bold truncate w-full">{nextStopName}</span>
                    <span className="text-lg opacity-80">NEXT STOP</span>
                </div>
                <div className={infoCardClasses}>
                    <EtaIcon />
                    <span className="text-4xl font-bold">{bus.eta} <span className="text-2xl">MIN</span></span>
                    <span className="text-lg opacity-80">ETA</span>
                </div>
                <div className={infoCardClasses}>
                    <OccupancyIcon />
                    <span className="text-4xl font-bold">{Math.round(bus.occupancy)}%</span>
                    <span className="text-lg opacity-80">OCCUPANCY</span>
                </div>
            </div>
            
            <div className="flex justify-center">
                 <BrutalistButton onClick={() => setIsReportModalOpen(true)} className="!bg-yellow-400 !text-black hover:!bg-yellow-500 !border-black w-full max-w-md">
                    Report Issue
                </BrutalistButton>
            </div>

            <ReportIssueModal
                isOpen={isReportModalOpen}
                onClose={() => setIsReportModalOpen(false)}
                onSubmit={onReportSubmit}
                busId={bus.id}
            />
            
            <NapGuardOverlay 
                isOpen={isNapGuardOpen} 
                onClose={() => setIsNapGuardOpen(false)} 
                destinationName={bus.lastStop}
                eta={15}
            />
        </div>
    );
};
    