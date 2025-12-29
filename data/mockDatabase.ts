
import { BusStop } from '../types';

// 1. STOPS TABLE (Master list of all unique stops)
// Keys MUST match the 'id' field for getStopById to work correctly
export const STOPS_DB: Record<string, BusStop> = {
  'stop-csmt-station': { id: 'stop-csmt-station', name: 'CSMT Station', routes: [], position: { lat: 18.9401, lng: 72.8355 } },
  'stop-churchgate': { id: 'stop-churchgate', name: 'Churchgate', routes: [], position: { lat: 18.9324, lng: 72.8295 } },
  'stop-wtc': { id: 'stop-wtc', name: 'World Trade Centre', routes: [], position: { lat: 18.9103, lng: 72.8166 } },
  'stop-hutatma-chowk': { id: 'stop-hutatma-chowk', name: 'Hutatma Chowk', routes: [], position: { lat: 18.9350, lng: 72.8330 } },
  'stop-dadar-st-e': { id: 'stop-dadar-st-e', name: 'Dadar Station (E)', routes: [], position: { lat: 19.0195, lng: 72.8437 } },
  'stop-dadar-st-w': { id: 'stop-dadar-st-w', name: 'Dadar Station (W)', routes: [], position: { lat: 19.0180, lng: 72.8415 } },
  'stop-worli-depot': { id: 'stop-worli-depot', name: 'Worli Depot', routes: [], position: { lat: 19.0093, lng: 72.8175 } },
  'stop-bandra-st': { id: 'stop-bandra-st', name: 'Bandra Station', routes: [], position: { lat: 19.0549, lng: 72.8404 } },
  'stop-sion-circle': { id: 'stop-sion-circle', name: 'Sion Circle', routes: [], position: { lat: 19.0435, lng: 72.8628 } },
  'stop-wadala-depot': { id: 'stop-wadala-depot', name: 'Wadala Depot', routes: [], position: { lat: 19.0211, lng: 72.8611 } },
  'stop-mahim-bus-st': { id: 'stop-mahim-bus-st', name: 'Mahim Bus Station', routes: [], position: { lat: 19.0398, lng: 72.8444 } },
  'stop-kurla-st': { id: 'stop-kurla-st', name: 'Kurla Station', routes: [], position: { lat: 19.0660, lng: 72.8856 } },
  'stop-chembur-colony': { id: 'stop-chembur-colony', name: 'Chembur Colony', routes: [], position: { lat: 19.0453, lng: 72.8980 } },
  'stop-santacruz-depot': { id: 'stop-santacruz-depot', name: 'Santacruz Depot', routes: [], position: { lat: 19.0840, lng: 72.8420 } },
  'stop-santacruz-st': { id: 'stop-santacruz-st', name: 'Santacruz Station (E)', routes: [], position: { lat: 19.0818, lng: 72.8458 } },
  'stop-juhu-beach': { id: 'stop-juhu-beach', name: 'Juhu Beach', routes: [], position: { lat: 19.0982, lng: 72.8265 } },
  'stop-andheri-st-e': { id: 'stop-andheri-st-e', name: 'Andheri Station (E)', routes: [], position: { lat: 19.1197, lng: 72.8464 } },
  'stop-andheri-st-w': { id: 'stop-andheri-st-w', name: 'Andheri Station (W)', routes: [], position: { lat: 19.1189, lng: 72.8441 } },
  'stop-versova': { id: 'stop-versova', name: 'Versova', routes: [], position: { lat: 19.1311, lng: 72.8185 } },
  'stop-lokhandwala': { id: 'stop-lokhandwala', name: 'Lokhandwala Complex', routes: [], position: { lat: 19.1350, lng: 72.8310 } },
  'stop-powai': { id: 'stop-powai', name: 'Powai', routes: [], position: { lat: 19.1238, lng: 72.9097 } },
  'stop-pratiksha-nagar': { id: 'stop-pratiksha-nagar', name: 'Pratiksha Nagar', routes: [], position: { lat: 19.0498, lng: 72.8695 } },
  'stop-vashi-highway': { id: 'stop-vashi-highway', name: 'Vashi Highway', routes: [], position: { lat: 19.0645, lng: 72.9976 } },
  'stop-cbd-belapur-bs': { id: 'stop-cbd-belapur-bs', name: 'CBD Belapur', routes: [], position: { lat: 19.0186, lng: 73.0391 } },
  'stop-linking-road': { id: 'stop-linking-road', name: 'Linking Road', routes: [], position: { lat: 19.0624, lng: 72.8345 } },
  'stop-bkc': { id: 'stop-bkc', name: 'BKC', routes: [], position: { lat: 19.0664, lng: 72.8620 } }
};

// 2. ROUTES TABLE (Metadata about routes)
export interface RouteDefinition {
    id: string;
    routeNo: string; // e.g., "A-115"
    description: string;
    type: 'AC' | 'Non-AC' | 'Express';
    frequency: number; // mins
    path: string[]; // Array of Stop IDs in order
}

export const ROUTES_DB: RouteDefinition[] = [
    {
        id: 'A-115-PN-WTC',
        routeNo: 'A-115',
        description: 'Churchgate to World Trade Centre',
        type: 'AC',
        frequency: 12,
        path: ['stop-pratiksha-nagar', 'stop-sion-circle', 'stop-dadar-st-e', 'stop-worli-depot', 'stop-churchgate', 'stop-wtc']
    },
    {
        id: '356LTD-SantacruzDepot-ChemburColony',
        routeNo: '356 LTD',
        description: 'Santacruz to Chembur',
        type: 'Non-AC',
        frequency: 15,
        path: ['stop-santacruz-depot', 'stop-bandra-st', 'stop-sion-circle', 'stop-kurla-st', 'stop-chembur-colony']
    },
    {
        id: 'C-505-SantacruzD-CBDBelapurBS',
        routeNo: 'C-505',
        description: 'Santacruz to CBD Belapur Express',
        type: 'Express',
        frequency: 20,
        path: ['stop-santacruz-depot', 'stop-sion-circle', 'stop-chembur-colony', 'stop-vashi-highway', 'stop-cbd-belapur-bs']
    },
    {
        id: '83-SS-AS',
        routeNo: '83',
        description: 'Santacruz to Andheri',
        type: 'Non-AC',
        frequency: 10,
        path: ['stop-santacruz-st', 'stop-juhu-beach', 'stop-versova', 'stop-lokhandwala', 'stop-andheri-st-w']
    },
    {
        id: '27-LTD-WD-CSMT',
        routeNo: '27 LTD',
        description: 'Worli to CSMT',
        type: 'Non-AC',
        frequency: 15,
        path: ['stop-worli-depot', 'stop-dadar-st-w', 'stop-hutatma-chowk', 'stop-csmt-station']
    },
    {
        id: 'C-51-WD-WTC',
        routeNo: 'C-51',
        description: 'Wadala to Bandra',
        type: 'AC',
        frequency: 25,
        path: ['stop-wadala-depot', 'stop-sion-circle', 'stop-bkc', 'stop-linking-road', 'stop-bandra-st', 'stop-mahim-bus-st']
    },
];

// Helper to generate timetables based on frequency
export const generateTimetable = (startHour: number, endHour: number, frequencyMins: number): string[] => {
    const times: string[] = [];
    for (let h = startHour; h < endHour; h++) {
        for (let m = 0; m < 60; m += frequencyMins) {
            times.push(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`);
        }
    }
    return times;
};
