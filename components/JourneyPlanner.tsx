
import React from 'react';
import { AdvancedJourneyPlanner } from './AdvancedJourneyPlanner';

/**
 * Wrapper component to maintain legacy import compatibility 
 * while utilizing the New Advanced Journey Planner logic.
 */
export const JourneyPlanner: React.FC<any> = (props) => {
    return <AdvancedJourneyPlanner {...props} />;
};
