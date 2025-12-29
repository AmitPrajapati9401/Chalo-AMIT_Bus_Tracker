
import { STOPS_DB, ROUTES_DB, generateTimetable } from '../data/mockDatabase';
import type { JourneyPlan, BusDetails as BusDetailsType, BusSearchResult, StopDetails, JourneyStep, StopRoute } from '../types';

// --- Helper Functions ---
const findStopByName = (name: string) => {
    if (!name) return null;
    const lowerCaseName = name.toLowerCase().trim();
    return Object.values(STOPS_DB).find(s => s.name.toLowerCase().trim().includes(lowerCaseName));
}

const getStopById = (id: string) => STOPS_DB[id];

// --- Exported Service Functions ---

export const findBusRoutes = async (query: string): Promise<BusSearchResult[]> => {
    const lowerCaseQuery = query.toLowerCase();
    // Search in ROUTES_DB
    return ROUTES_DB.filter(r => r.routeNo.toLowerCase().includes(lowerCaseQuery))
        .map(r => {
            const firstStop = getStopById(r.path[0])?.name || 'Unknown';
            const lastStop = getStopById(r.path[r.path.length - 1])?.name || 'Unknown';
            return {
                route: r.routeNo,
                id: r.id,
                firstStop: firstStop,
                lastStop: lastStop
            };
        });
};

export const getBusDetails = async (routeIdentifier: string): Promise<BusDetailsType | null> => {
    // Find route by Route No (e.g. "A-115") or ID
    const route = ROUTES_DB.find(r => r.routeNo === routeIdentifier || r.id === routeIdentifier);
    
    if (!route) return null;

    const stopNames = route.path.map(id => getStopById(id)?.name || id);
    
    return {
        stops: stopNames,
        frequency: `Every ${route.frequency} mins`,
        alerts: route.type === 'AC' ? ['AC Service Available'] : [],
        timetable: generateTimetable(6, 22, route.frequency), // Generate 6AM to 10PM timetable
        accessibility: {
            isWheelchairAccessible: route.type === 'AC', // Mock logic: AC buses are accessible
            hasAudioAnnouncements: true
        }
    };
};

export const getStopDetails = async (stopName: string): Promise<StopDetails | null> => {
    const stop = findStopByName(stopName);
    if (!stop) return null;

    const routes: StopRoute[] = [];

    ROUTES_DB.forEach(route => {
        if (route.path.includes(stop.id)) {
            const lastStopId = route.path[route.path.length - 1];
            const destination = getStopById(lastStopId)?.name || 'Unknown';
            routes.push({
                route: route.routeNo,
                destination: destination,
            });
        }
    });
    return { routes };
};

export const findLocations = async (query: string): Promise<{name: string}[]> => {
    const lowerCaseQuery = query.toLowerCase();
    return Object.values(STOPS_DB)
        .filter(s => s.name.toLowerCase().includes(lowerCaseQuery))
        .map(s => ({ name: s.name }));
};

export const planJourney = async (from: string, to: string): Promise<JourneyPlan[]> => {
    const fromStop = findStopByName(from);
    const toStop = findStopByName(to);

    if (!fromStop || !toStop) return [];

    const plans: JourneyPlan[] = [];

    // --- Find Direct Routes ---
    ROUTES_DB.forEach(route => {
        const fromIndex = route.path.indexOf(fromStop.id);
        const toIndex = route.path.indexOf(toStop.id);

        // Valid forward journey
        if (fromIndex > -1 && toIndex > -1 && fromIndex < toIndex) {
            const stopsOnJourneyIds = route.path.slice(fromIndex, toIndex + 1);
            const stopsOnJourney = stopsOnJourneyIds.map(id => getStopById(id));
            const travelTimeMinutes = stopsOnJourney.length * 4; // Estimate 4 mins per stop
            
            const routeLastStop = getStopById(route.path[route.path.length - 1]);

            const structuredSteps: JourneyStep[] = [
                { type: 'start', description: `Start at ${fromStop.name}`, stop: { name: fromStop.name, position: fromStop.position } },
                { type: 'bus', description: `Board Bus ${route.routeNo} towards ${routeLastStop?.name}`, busRoute: route.id, stop: { name: fromStop.name, position: fromStop.position } },
                { type: 'end', description: `Arrive at ${toStop.name}`, stop: { name: toStop.name, position: toStop.position } }
            ];

            // Calculate distance roughly
            const distanceKm = stopsOnJourney.length * 1.2; 
            const carbonSaving = distanceKm * 0.15; 

            const plan: JourneyPlan = {
                routeName: route.routeNo,
                routeId: route.id,
                firstStop: fromStop.name,
                lastStop: toStop.name,
                travelTime: `${travelTimeMinutes} Mins`,
                steps: [
                    `From: ${fromStop.name}`,
                    `Board Bus ${route.routeNo}`,
                    `Alight at: ${toStop.name}`
                ],
                structuredSteps,
                estimatedArrivalTime: new Date(Date.now() + travelTimeMinutes * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                fareEstimate: `₹ ${Math.min(10 + (stopsOnJourney.length - 1) * 5, 25)}`,
                liveStatus: 'Scheduled',
                carbonSaving: parseFloat(carbonSaving.toFixed(2))
            };
            plans.push(plan);
        }
    });
    
    return plans;
};
