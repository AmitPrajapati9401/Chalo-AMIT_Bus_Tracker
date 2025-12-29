import { GoogleGenAI, Type } from "@google/genai";
import type { JourneyPlan, Source, Alert, BusDetails, BusSearchResult, RouteRecommendation, Message, Transaction, StopDetails } from '../types';

/**
 * Helper to get a fresh AI client instance.
 * This ensures the latest environment context is used for every request.
 */
const getAi = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({ apiKey });
};

/**
 * Robustly flattens potential objects within steps to strings
 * This is the critical fix for "Minified React error #31"
 */
const normalizeSteps = (steps: any[]): string[] => {
    if (!Array.isArray(steps)) return [];
    return steps.map(step => {
        if (typeof step === 'string') return step;
        if (typeof step === 'object' && step !== null) {
            const parts = [];
            if (step.step_number) parts.push(`${step.step_number}.`);
            if (step.action) parts.push(step.action);
            if (step.description) parts.push(step.description);
            if (step.route_details) parts.push(step.route_details);
            if (step.duration_minutes) parts.push(`[${step.duration_minutes} min]`);
            return parts.length > 0 ? parts.join(' ') : JSON.stringify(step);
        }
        return String(step);
    });
};

export const planJourney = async (from: string, to: string, filter: 'fastest' | 'fewest transfers' = 'fastest'): Promise<{ plans: JourneyPlan[], sources: Source[] }> => {
  const ai = getAi();
  if (!ai) {
     return {
         plans: [{ routeName: 'Mock Route', travelTime: '30m', steps: ['Step 1', 'Step 2'], estimatedArrivalTime: '12:00', fareEstimate: '₹20' }],
         sources: []
     };
  }

  try {
    const prompt = `Plan a public transport journey in Mumbai from "${from}" to "${to}" prioritizing ${filter}. 
    Available modes: BEST buses, Mumbai Metro, Suburban Trains.
    
    IMPORTANT: For the "steps" field, you MUST return an array of SIMPLE STRINGS.
    Return a JSON array of journey plans with these exact fields:
    routeName, travelTime, steps (array of strings), estimatedArrivalTime, fareEstimate, routeId (if BEST bus), firstStop, lastStop, carbonSaving (number in kg).`;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: { 
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
      },
    });

    let rawPlans: any[] = [];
    const text = response.text || '[]';
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const cleanJson = jsonMatch ? jsonMatch[0] : text;
    rawPlans = JSON.parse(cleanJson);
    
    if (!Array.isArray(rawPlans)) rawPlans = (rawPlans as any).plans || [];
    
    const plans: JourneyPlan[] = rawPlans.map(p => ({
        routeName: String(p.routeName || 'Unknown Route'),
        travelTime: String(p.travelTime || 'N/A'),
        steps: normalizeSteps(p.steps),
        routeId: p.routeId ? String(p.routeId) : undefined,
        firstStop: p.firstStop ? String(p.firstStop) : undefined,
        lastStop: p.lastStop ? String(p.lastStop) : undefined,
        estimatedArrivalTime: p.estimatedArrivalTime ? String(p.estimatedArrivalTime) : undefined,
        fareEstimate: p.fareEstimate ? String(p.fareEstimate) : undefined,
        carbonSaving: typeof p.carbonSaving === 'number' ? p.carbonSaving : undefined,
    }));

    const sources: Source[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
        groundingChunks.forEach(chunk => {
            if (chunk.web) {
                sources.push({ web: { uri: chunk.web.uri, title: chunk.web.title || chunk.web.uri } });
            }
        });
    }

    return { plans, sources };
  } catch (error) {
    console.error("Plan Journey Error:", error);
    throw new Error("Failed to plan journey. Please try again.");
  }
};

export const findLocations = async (query: string): Promise<{name: string}[]> => {
    const mockLocations = ["Dadar Station", "Andheri East", "CSMT", "Bandra Kurla Complex", "Worli Depot", "Churchgate", "Borivali West", "Gateway of India"];
    return mockLocations
        .filter(loc => loc.toLowerCase().includes(query.toLowerCase()))
        .map(name => ({ name }));
};

export const findBusRoutes = async (query: string): Promise<BusSearchResult[]> => {
    return [{ route: query || '356', id: '356-Mock', firstStop: 'DN Nagar', lastStop: 'CSMT' }];
};

export const getBusDetails = async (busRoute: string): Promise<{ details: BusDetails, sources: Source[] }> => {
    return {
        details: {
            stops: ["Stop A", "Stop B", "Stop C"],
            frequency: "10-15 mins",
            alerts: [],
            timetable: ["07:00", "07:30", "08:00"]
        },
        sources: []
    };
};

export const getSmartReplies = async (lastMessage: string): Promise<string[]> => {
    const ai = getAi();
    if (!ai) return ["Okay", "Thanks", "Update?"];
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Generate 3 short quick reply options for: '${lastMessage}'. Return ONLY a JSON array of strings.`,
            config: {
                responseMimeType: "application/json"
            }
        });
        const text = response.text || '[]';
        return JSON.parse(text);
    } catch (e) {
        return ["Okay", "Thanks", "Update?"];
    }
};

export const getChatReply = async (history: Message[], context: string): Promise<string> => {
    const ai = getAi();
    if (!ai) return "AI is currently offline.";
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `You are TransitBot, helping a user in a ${context} chat room. Respond concisely.`,
        });
        return response.text || "I'm here to help!";
    } catch (e) {
        return "I encountered an error processing that.";
    }
};

export const getFareDetails = async (route: string, from: string, to: string): Promise<{ fare: string }> => {
    return { fare: "20" };
};

export const getServiceAlerts = async (): Promise<{ alerts: Alert[], sources: Source[] }> => {
    const ai = getAi();
    if (!ai) return { alerts: [], sources: [] };
    try {
        const prompt = "Find latest public transport service alerts for BEST buses and Mumbai Metro. Return a JSON array of alerts with fields: id, type (delay/diversion/info/resolved), title, timestamp, message.";
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: { 
                tools: [{ googleSearch: {} }],
                responseMimeType: "application/json"
            },
        });
        const alerts: Alert[] = JSON.parse(response.text || '[]');
        const sources: Source[] = [];
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) {
            chunks.forEach(c => { if (c.web) sources.push({ web: { uri: c.web.uri, title: c.web.title || c.web.uri } }); });
        }
        return { alerts, sources };
    } catch (e) {
        return { alerts: [], sources: [] };
    }
};

export const getMoovitAlerts = async (): Promise<{ alerts: Alert[], sources: Source[] }> => {
    return getServiceAlerts();
};

export const getStopDetails = async (stopName: string): Promise<StopDetails | null> => {
    return {
        routes: [
            { route: "356 LTD", destination: "Chembur Colony" },
            { route: "C-505", destination: "CBD Belapur" }
        ]
    };
};

export const getRouteRecommendations = async (from: string, to: string): Promise<RouteRecommendation[]> => {
    return [
        { routeName: "356 LTD", reason: "Fastest option", details: { type: "AC", avgTravelTime: "45m", avgFare: "₹20" }, routeId: "356-Mock", firstStop: from, lastStop: to }
    ];
};

export const getAccessibilityInfo = async (routeId: string): Promise<any> => {
    return { isWheelchairAccessible: true, hasAudioAnnouncements: true };
};

export const getPredictedOccupancy = async (routeId: string, stopId: string): Promise<'Low' | 'Medium' | 'High'> => {
    return 'Medium';
};

export const analyzeSpendingHabits = async (transactions: Transaction[]): Promise<{ recommendation: string, savings: string }> => {
    const ai = getAi();
    if (!ai || transactions.length === 0) return { recommendation: "Consider buying a Weekly Pass for better savings.", savings: "₹150/month" };
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Analyze these transport transactions and suggest a pass: ${JSON.stringify(transactions)}. Return JSON: { recommendation: string, savings: string }`,
            config: { responseMimeType: "application/json" }
        });
        return JSON.parse(response.text || '{}');
    } catch (e) {
        return { recommendation: "Consider buying a Weekly Pass for better savings.", savings: "₹150/month" };
    }
};

export const identifyBusStopFromImage = async (base64: string, lat: number, lng: number): Promise<{ identifiedName: string, confidence: number }> => {
    const ai = getAi();
    if (!ai) return { identifiedName: "Dadar Station", confidence: 0.95 };
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: {
                parts: [
                    { inlineData: { data: base64.split(',')[1], mimeType: "image/jpeg" } },
                    { text: `Identify this Mumbai bus stop pole. Current GPS: ${lat}, ${lng}. Return JSON: { identifiedName: string, confidence: number }` }
                ]
            },
            config: { responseMimeType: "application/json" }
        });
        return JSON.parse(response.text || '{}');
    } catch (e) {
        return { identifiedName: "Dadar Station", confidence: 0.8 };
    }
};
