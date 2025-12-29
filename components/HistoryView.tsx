
import React, { useState } from 'react';
import type { SavedJourney, JourneyPlan } from '../types';
import { View, DesignStyle } from '../types';
import { BrutalistButton } from './BrutalistButton';
import { useDesign } from '../contexts/DesignContext';

const JourneyPlanDetails: React.FC<{ plan: JourneyPlan }> = ({ plan }) => {
    return (
        <div className="mt-3 pt-3 border-t-2 border-dashed border-black/20 space-y-2">
            <div className="flex justify-between text-sm font-black uppercase">
                <span>{plan.routeName} ({plan.travelTime})</span>
                <span>{plan.fareEstimate}</span>
            </div>
            <ul className="space-y-1">
                {plan.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs font-bold text-black/70">
                        <span className="text-[var(--color-primary)]">•</span>
                        <span>{step}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const HistoryCard: React.FC<{
    journey: SavedJourney;
    onReplan: (from: string, to: string) => void;
    onDelete: (id: string) => void;
}> = ({ journey, onReplan, onDelete }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="p-4 bg-white border-2 border-black shadow-[4px_4px_0_black] transition-all">
            <div className="flex justify-between items-start gap-4">
                <div className="flex-grow">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Trip Log</p>
                    <h3 className="text-lg font-black leading-tight uppercase">{journey.from}</h3>
                    <div className="h-4 border-l-2 border-black ml-2 my-1 opacity-20"></div>
                    <h3 className="text-lg font-black leading-tight uppercase">{journey.to}</h3>
                    <p className="text-[10px] font-mono mt-2 opacity-60">Planned on {journey.savedAt}</p>
                </div>
                <div className="flex flex-col gap-2">
                    <BrutalistButton onClick={() => setIsExpanded(!isExpanded)} className="!p-2 !text-xs">
                        {isExpanded ? 'Hide' : 'Details'}
                    </BrutalistButton>
                </div>
            </div>

            {isExpanded && (
                <div className="mt-4 pt-4 border-t-4 border-black space-y-4">
                    <div className="space-y-2">
                        {journey.plans.map((plan, index) => <JourneyPlanDetails key={index} plan={plan} />)}
                    </div>
                    <div className="flex gap-2 justify-end">
                        <BrutalistButton onClick={() => onDelete(journey.id)} className="!bg-red-500 !text-white !border-red-700 !py-1 !text-xs">Delete</BrutalistButton>
                        <BrutalistButton onClick={() => onReplan(journey.from, journey.to)} className="!py-1 !text-xs">Re-plan</BrutalistButton>
                    </div>
                </div>
            )}
        </div>
    )
};

interface HistoryViewProps {
  journeys: SavedJourney[];
  onReplan: (from: string, to: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  setActiveView: (view: View) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ journeys, onReplan, onDelete, onClearAll, setActiveView }) => {
  if (journeys.length === 0) {
    return (
        <div className="p-8 flex-grow flex flex-col justify-center items-center text-center">
            <h2 className="text-4xl font-black uppercase mb-4">No History</h2>
            <p className="font-bold opacity-60 max-w-xs mb-8">Your planned trips will appear here automatically.</p>
            <BrutalistButton onClick={() => setActiveView(View.PLAN)}>Plan First Trip</BrutalistButton>
        </div>
    );
  }

  return (
    <div className="p-4 flex-grow flex flex-col space-y-4">
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-black uppercase tracking-tighter">Archives</h2>
          <BrutalistButton onClick={onClearAll} className="!bg-red-500 !text-white !border-red-700 !py-1 !text-xs">Clear All</BrutalistButton>
      </div>
      <div className="flex-grow space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {journeys.map(journey => (
          <HistoryCard key={journey.id} journey={journey} onReplan={onReplan} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};
