
import type { BusStop, BusDetails, BusSearchResult } from '../types';

export const busStops: BusStop[] = [
    // South Mumbai
    { id: 'stop-csmt-station', name: 'CSMT Station', routes: [], position: { lat: 18.9401, lng: 72.8355 } },
    { id: 'stop-churchgate', name: 'Churchgate', routes: [], position: { lat: 18.9324, lng: 72.8295 } },
    { id: 'stop-wtc', name: 'World Trade Centre', routes: [], position: { lat: 18.9103, lng: 72.8166 } },
    { id: 'stop-gateway-of-india', name: 'Gateway of India', routes: [], position: { lat: 18.9220, lng: 72.8345 } },
    { id: 'stop-colaba-causeway', name: 'Colaba Causeway', routes: [], position: { lat: 18.9168, lng: 72.8302 } },
    { id: 'stop-nariman-point', name: 'Nariman Point', routes: [], position: { lat: 18.9244, lng: 72.8228 } },
    { id: 'stop-hutatma-chowk', name: 'Hutatma Chowk', routes: [], position: { lat: 18.9350, lng: 72.8330 } },

    // Central Mumbai
    { id: 'stop-dadar-st-e', name: 'Dadar Station (E)', routes: [], position: { lat: 19.0195, lng: 72.8437 } },
    { id: 'stop-dadar-st-w', name: 'Dadar Station (W)', routes: [], position: { lat: 19.0180, lng: 72.8415 } },
    { id: 'stop-worli-depot', name: 'Worli Depot', routes: [], position: { lat: 19.0093, lng: 72.8175 } },
    { id: 'stop-mahim-bus-st', name: 'Mahim Bus Station', routes: [], position: { lat: 19.0398, lng: 72.8444 } },
    { id: 'stop-sion-circle', name: 'Sion Circle', routes: [], position: { lat: 19.0435, lng: 72.8628 } },
    { id: 'stop-pratiksha-nagar', name: 'Pratiksha Nagar', routes: [], position: { lat: 19.0498, lng: 72.8695 } },
    { id: 'stop-pratiksha-nagar-depot', name: 'Pratiksha Nagar Depot', routes: [], position: { lat: 19.0480, lng: 72.8680 } },
    { id: 'stop-wadala-depot', name: 'Wadala Depot', routes: [], position: { lat: 19.0211, lng: 72.8611 } },

    // Western Suburbs
    { id: 'stop-bandra-st', name: 'Bandra Station', routes: [], position: { lat: 19.0549, lng: 72.8404 } },
    { id: 'stop-linking-road', name: 'Linking Road', routes: [], position: { lat: 19.0624, lng: 72.8345 } },
    { id: 'stop-carter-road', name: 'Carter Road', routes: [], position: { lat: 19.0682, lng: 72.8282 } },
    { id: 'stop-bkc', name: 'BKC', routes: [], position: { lat: 19.0664, lng: 72.8620 } },
    { id: 'stop-andheri-st-e', name: 'Andheri Station (E)', routes: [], position: { lat: 19.1197, lng: 72.8464 } },
    { id: 'stop-andheri-st-w', name: 'Andheri Station (W)', routes: [], position: { lat: 19.1189, lng: 72.8441 } },
    { id: 'stop-juhu-beach', name: 'Juhu Beach', routes: [], position: { lat: 19.0982, lng: 72.8265 } },
    { id: 'stop-lokhandwala', name: 'Lokhandwala Complex', routes: [], position: { lat: 19.1350, lng: 72.8310 } },
    { id: 'stop-versova', name: 'Versova', routes: [], position: { lat: 19.1311, lng: 72.8185 } },
    { id: 'stop-santacruz-st', name: 'Santacruz Station (E)', routes: [], position: { lat: 19.0818, lng: 72.8458 } },
    { id: 'stop-santacruz-depot', name: 'Santacruz Depot', routes: [], position: { lat: 19.0840, lng: 72.8420 } },
    
    // Eastern Suburbs & Powai
    { id: 'stop-kurla-st', name: 'Kurla Station', routes: [], position: { lat: 19.0660, lng: 72.8856 } },
    { id: 'stop-ghatkopar-st', name: 'Ghatkopar Station', routes: [], position: { lat: 19.0851, lng: 72.9084 } },
    { id: 'stop-sakinaka', name: 'Sakinaka', routes: [], position: { lat: 19.1065, lng: 72.8829 } },
    { id: 'stop-powai', name: 'Powai', routes: [], position: { lat: 19.1238, lng: 72.9097 } },
    { id: 'stop-iit-bombay', name: 'IIT Bombay', routes: [], position: { lat: 19.1332, lng: 72.9154 } },
    { id: 'stop-hiranandani', name: 'Hiranandani Gardens', routes: [], position: { lat: 19.1186, lng: 72.9079 } },
    { id: 'stop-chembur-colony', name: 'Chembur Colony', routes: [], position: { lat: 19.0453, lng: 72.8980 } },
    
    // Navi Mumbai (Mock locations for C-505)
    { id: 'stop-cbd-belapur-bs', name: 'CBD Belapur Bus Station', routes: [], position: { lat: 19.0186, lng: 73.0391 } },
    { id: 'stop-vashi-highway', name: 'Vashi Highway', routes: [], position: { lat: 19.0645, lng: 72.9976 } },
];

export const routeDefinitions: Record<string, string[]> = {
    'A-115-PN-WTC': [
        'stop-pratiksha-nagar', 'stop-sion-circle', 'stop-dadar-st-e', 'stop-worli-depot', 'stop-churchgate', 'stop-wtc'
    ],
    '27-LTD-WD-CSMT': [
        'stop-worli-depot', 'stop-dadar-st-w', 'stop-hutatma-chowk', 'stop-csmt-station'
    ],
    'C-51-WD-WTC': [
        'stop-wadala-depot', 'stop-sion-circle', 'stop-bkc', 'stop-linking-road', 'stop-bandra-st', 'stop-mahim-bus-st'
    ],
    '83-SS-AS': [
        'stop-santacruz-st', 'stop-juhu-beach', 'stop-versova', 'stop-lokhandwala', 'stop-andheri-st-w'
    ],
    '356LTD-SantacruzDepot-ChemburColony': [
        'stop-santacruz-depot', 'stop-bkc', 'stop-kurla-st', 'stop-chembur-colony'
    ],
    'C-505-SantacruzD-CBDBelapurBS': [
        'stop-santacruz-depot', 'stop-sion-circle', 'stop-vashi-highway', 'stop-cbd-belapur-bs'
    ]
};

const getStopNames = (routeId: string): string[] => {
    const stopIds = routeDefinitions[routeId];
    if (!stopIds) return [];
    return stopIds
        .map(id => {
            const stop = busStops.find(s => s.id === id);
            if (!stop) {
                console.warn(`[Data Integrity Warning] Stop ID "${id}" in route definition "${routeId}" was not found in the main busStops list.`);
                return null;
            }
            return stop.name;
        })
        .filter((name): name is string => name !== null);
}

export const busDetails: Record<string, BusDetails> = {
    'A-115': {
        stops: getStopNames('A-115-PN-WTC'),
        frequency: 'Every 10-15 mins (peak), 20-25 mins (off-peak)',
        alerts: ['This is a fully air-conditioned route.'],
        timetable: ['06:00', '06:15', '06:30', '06:45', '07:00', '...'],
    },
    '27 LTD': {
        stops: getStopNames('27-LTD-WD-CSMT'),
        frequency: 'Every 8-12 mins (peak), 15-20 mins (off-peak)',
        alerts: ['This is a limited stop express service.'],
        timetable: ['05:30', '05:40', '05:50', '06:00', '...'],
    },
    'C-51': {
        stops: getStopNames('C-51-WD-WTC'),
        frequency: 'Every 20-30 mins',
        alerts: [],
        timetable: ['07:00', '07:30', '08:00', '...'],
    },
    '83': {
        stops: getStopNames('83-SS-AS'),
        frequency: 'Every 15-25 mins',
        alerts: ['Route may be congested near Juhu Circle.'],
        timetable: ['06:45', '07:05', '07:25', '...'],
    },
    '356 LTD': {
        stops: getStopNames('356LTD-SantacruzDepot-ChemburColony'),
        frequency: 'Every 15 mins',
        alerts: [],
        timetable: ['06:00', '06:20', '06:40', '...']
    },
    'C-505': {
         stops: getStopNames('C-505-SantacruzD-CBDBelapurBS'),
         frequency: 'Every 20 mins',
         alerts: ['Express route via Highway.'],
         timetable: ['07:00', '07:30', '08:00', '...']
    }
};

export const busSearchResults: BusSearchResult[] = [
    { route: 'A-115', id: 'A-115-PN-WTC', firstStop: 'Pratiksha Nagar', lastStop: 'World Trade Centre' },
    { route: '27 LTD', id: '27-LTD-WD-CSMT', firstStop: 'Worli Depot', lastStop: 'CSMT Station' },
    { route: 'C-51', id: 'C-51-WD-WTC', firstStop: 'Wadala Depot', lastStop: 'Mahim Bus Station' },
    { route: '83', id: '83-SS-AS', firstStop: 'Santacruz Station (E)', lastStop: 'Andheri Station (W)' },
    { route: '356 LTD', id: '356LTD-SantacruzDepot-ChemburColony', firstStop: 'Santacruz Depot', lastStop: 'Chembur Colony' },
    { route: 'C-505', id: 'C-505-SantacruzD-CBDBelapurBS', firstStop: 'Santacruz Depot', lastStop: 'CBD Belapur Bus Station' }
];
