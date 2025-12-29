import React, { useState, useEffect } from 'react';
import { View, type TicketDetails } from '../types';
import { BrutalistButton } from './BrutalistButton';

interface GeneratedTicketViewProps {
  ticketDetails: TicketDetails | null;
  setActiveView: (view: View) => void;
}

const BestLogo = () => (
    <svg width="80" height="92" viewBox="0 0 100 115" xmlns="http://www.w3.org/2000/svg" aria-label="BEST undertaking logo">
        <g>
            <rect x="18" y="90" width="64" height="25" rx="12.5" fill="#D93025" />
            <text x="50" y="107.5" fontFamily="Poppins, Arial, sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">बेस्ट</text>
        </g>
        <g transform="translate(0, -2)">
            <circle cx="50" cy="48" r="45" fill="#D93025" />
            <circle cx="50" cy="48" r="40" fill="white" />
            <circle cx="50" cy="48" r="36" fill="#D93025" />
            <path d="M43,28 h14 v8 c5,2 8,10 8,20 c0,10 -7,18 -15,18 s-15,-8 -15,-18 c0,-10 3,-18 8,-20 v-8 z" fill="white" />
            <g transform="translate(0, 5)">
                <rect x="42" y="40" width="16" height="23" fill="#D93025" rx="1" />
                <rect x="44" y="42" width="12" height="7" fill="white" />
                <rect x="44" y="52" width="4" height="4" fill="white" />
                <rect x="52" y="52" width="4" height="4" fill="white" />
            </g>
        </g>
    </svg>
);


const QrCode = () => {
    const size = 120;
    const modules = 25;
    const moduleSize = size / modules;
    const dotRadius = moduleSize / 2.2;

    const qrMatrix = React.useMemo(() => {
        const matrix = Array(modules).fill(0).map(() => Array(modules).fill(0));

        const finderPattern = [
            [1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1],
        ];

        const drawPattern = (x: number, y: number, pattern: number[][]) => {
            for (let i = 0; i < pattern.length; i++) {
                for (let j = 0; j < pattern[0].length; j++) {
                    if (pattern[i][j] === 1) {
                         matrix[y + i][x + j] = 1;
                    }
                }
            }
        };

        drawPattern(0, 0, finderPattern);
        drawPattern(modules - 7, 0, finderPattern);
        drawPattern(0, modules - 7, finderPattern);

        const isReserved = (r: number, c: number) => {
            return (r < 7 && c < 7) || (r < 7 && c >= modules - 7) || (r >= modules - 7 && c < 7);
        };
        
        for (let i = 0; i < modules; i++) {
            for (let j = 0; j < modules; j++) {
                if (!isReserved(i, j)) {
                    if (Math.random() > 0.5) {
                        matrix[i][j] = 1;
                    }
                }
            }
        }
        
        return matrix;
    }, []);

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg">
            <rect width={size} height={size} fill="white" />
            {qrMatrix.map((row, i) =>
                row.map((cell, j) =>
                    cell === 1 ? (
                        <circle
                            key={`${i}-${j}`}
                            cx={(j + 0.5) * moduleSize}
                            cy={(i + 0.5) * moduleSize}
                            r={dotRadius}
                            fill="black"
                        />
                    ) : null
                )
            )}
        </svg>
    );
};


export const GeneratedTicketView: React.FC<GeneratedTicketViewProps> = ({ ticketDetails: initialTicketDetails, setActiveView }) => {
  const [ticketDetails, setTicketDetails] = useState<TicketDetails | null>(initialTicketDetails);

  useEffect(() => {
    if (!initialTicketDetails) {
        try {
            const storedTicket = localStorage.getItem('transitTicketDetails');
            if (storedTicket) {
                setTicketDetails(JSON.parse(storedTicket));
            }
        } catch (e) {
            console.error("Failed to load ticket from localStorage", e);
        }
    }
  }, [initialTicketDetails]);

  if (!ticketDetails) {
    return (
      <div className="p-4 flex-grow flex flex-col items-center justify-center">
        <p className="text-2xl font-bold">No ticket details found.</p>
        <BrutalistButton onClick={() => setActiveView(View.BOOKING)} className="mt-4">
            Book a Ticket
        </BrutalistButton>
      </div>
    );
  }

  const { from, to, date, time, passenger, price, via, busNo, ticketNumber, conductorId } = ticketDetails;

  return (
    <div className="p-4 md:p-8 flex-grow flex flex-col items-center justify-center bg-[#e5e5e5] overflow-y-auto gap-6">
        <div className="w-full max-w-sm bg-white shadow-2xl p-4 text-black relative overflow-hidden flex-shrink-0" style={{ fontFamily: "'Courier New', Courier, monospace" }}>
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-transparent to-white" style={{ maskImage: 'radial-gradient(circle at 50% 0, black 3px, transparent 4px)', maskSize: '15px 8px', maskRepeat: 'repeat-x' }}></div>
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-transparent to-white" style={{ maskImage: 'radial-gradient(circle at 50% 100%, black 3px, transparent 4px)', maskSize: '15px 8px', maskRepeat: 'repeat-x' }}></div>

            <header className="flex flex-col items-center text-center border-b-2 border-dashed border-gray-400 pb-2">
                <BestLogo />
                <h1 className="text-lg sm:text-xl font-bold mt-2">Mumbai's Lifeline</h1>
                <p className="text-sm">Happy Journey</p>
            </header>
            
            <section className="my-4">
                <div className="flex justify-between items-center text-xl font-bold">
                    <span>Route:</span>
                    <span>{via}</span>
                </div>
                <div className="mt-2 text-sm">
                    <p><span className="font-bold">From:</span> {from}</p>
                    <p><span className="font-bold">To:</span> {to}</p>
                </div>
                <div className="text-center text-2xl sm:text-3xl font-bold my-3 p-2 border-y-2 border-black">
                    Total Fare: ₹{price}
                </div>
            </section>
            
            <section className="text-xs space-y-1 border-b-2 border-dashed border-gray-400 pb-3 mb-3">
                <div className="flex justify-between"><span>Date & Time:</span> <span>{date} | {time}</span></div>
                <div className="flex justify-between"><span>Bus No:</span> <span>{busNo}</span></div>
                <div className="flex justify-between"><span>Ticket No:</span> <span>{ticketNumber}</span></div>
                <div className="flex justify-between"><span>Conductor ID:</span> <span>{conductorId}</span></div>
                <div className="flex justify-between"><span>Type:</span> <span>ADULT ({passenger.adults})</span></div>
            </section>
            
            <section className="flex items-center justify-center my-3">
                <div className="text-center">
                    <QrCode />
                    <p className="text-[10px] max-w-[120px] leading-tight mt-1">Scan for Live Tracking & Passes (Chalo App)</p>
                </div>
            </section>
            
            <footer className="text-center text-[10px] leading-tight border-t-2 border-dashed border-gray-400 pt-2">
                <p><span className="font-bold">Helpline:</span> 1800-22-7550 | <span className="font-bold">Emergency:</span> 112</p>
                <p className="mt-1">Keep Mumbai Clean. Please offer your seat to those in need.</p>
            </footer>

        </div>
        <BrutalistButton onClick={() => setActiveView(View.HOME)} className="!bg-slate-800 !text-white hover:!bg-black flex-shrink-0">
            Done
        </BrutalistButton>
    </div>
  );
};
