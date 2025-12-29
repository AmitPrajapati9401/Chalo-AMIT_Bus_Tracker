

export interface Bus {
  id: string;
  route: string;
  firstStop: string;
  lastStop: string;
  position: {
    lat: number;
    lng: number;
  };
  eta: number; // ETA to immediate next stop in minutes
  occupancy: number; // percentage 0-100
  predictedOccupancy?: 'Low' | 'Medium' | 'High';
  currentTargetIndex: number;
  direction: 1 | -1;
  status: 'On Time' | 'Delayed';
}

export interface BusStop {
  id: string;
  name: string;
  routes: string[];
  position: {
    lat: number;
    lng: number;
  };
  description?: string;
}

export interface JourneyStep {
  type: 'walk' | 'bus' | 'train' | 'start' | 'end' | 'ride-share';
  description: string;
  stop?: {
    name: string;
    position: {
      lat: number;
      lng: number;
    };
  };
  busRoute?: string;
  cost?: string;
  provider?: string;
}


export interface JourneyPlan {
  routeName: string;
  travelTime: string;
  steps: string[];
  structuredSteps?: JourneyStep[];
  // For addBusToSimulation
  routeId?: string;
  firstStop?: string;
  lastStop?: string;
  // Other details
  estimatedArrivalTime?: string;
  fareEstimate?: string;
  liveStatus?: string;
  carbonSaving?: number; // kg of CO2 saved compared to car
}

export interface SavedJourney {
  id: string;
  from: string;
  to: string;
  plans: JourneyPlan[];
  savedAt: string;
}

export interface RecentSearch {
  from: string;
  to: string;
}

export interface FavoritePlace {
  id: 'home' | 'work' | string;
  name: string;
  address: string;
}

export interface FavoriteStop {
  id: string; // bus stop id
  name: string;
  routes: string[];
}

export interface Alert {
  id: number | string;
  type: 'delay' | 'diversion' | 'info' | 'resolved';
  title: string;
  timestamp: string;
  message: string;
}

export interface Source {
  web: {
    uri: string;
    title: string;
  };
}

export interface TicketDetails {
  from: string;
  to: string;
  date: string;
  time: string;
  ticketNumber: string;
  price: string;
  passenger: {
    adults: number;
    children: number;
  };
  via: string;
  journeyType: 'SINGLE' | 'RETURN';
  busNo: string;
  conductorId: string;
}

export interface StopRoute {
  route: string;
  destination: string;
}

export interface StopDetails {
  routes: StopRoute[];
}


export interface BusDetails {
  stops: string[];
  frequency: string;
  alerts: string[];
  timetable?: string[];
  accessibility?: {
    isWheelchairAccessible: boolean;
    hasAudioAnnouncements: boolean;
  };
}

export interface BusSearchResult {
  route: string;
  id: string;
  firstStop: string;
  lastStop: string;
}

export interface RouteRecommendation {
  routeName: string;
  reason: string;
  details: {
    type: string;
    avgTravelTime: string;
    avgFare: string;
  };
  routeId: string;
  firstStop: string;
  lastStop: string;
}

export interface Country {
    code: string;
    name: string;
    digits: number;
}

export const countries: Country[] = [
    { code: '+91', name: 'India', digits: 10 },
    { code: '+1', name: 'USA', digits: 10 },
    { code: '+44', name: 'UK', digits: 10 },
    { code: '+61', name: 'Australia', digits: 9 },
];

export enum DesignStyle {
  NEUBRUTALISM = 'Neubrutalism',
  FLAT = 'Flat Design',
  GLASSMORPHISM = 'Glassmorphism',
  MATERIAL3 = 'Material 3 Expressive',
  GHIBLI = 'Ghibli',
  CYBERPUNK = 'Cyberpunk',
}

export enum View {
  HOME = 'HOME',
  TRACK = 'TRACK',
  COMPARE = 'COMPARE',
  PLAN = 'PLAN',
  BOOKING = 'BOOKING',
  TICKET = 'TICKET',
  ALERTS = 'ALERTS',
  HISTORY = 'HISTORY',
  LOST_PROPERTY = 'LOST_PROPERTY',
  FEEDBACK = 'FEEDBACK',
  CONTACT_US = 'CONTACT_US',
  EXPLORE = 'EXPLORE',
  JOURNEY_DETAILS = 'JOURNEY_DETAILS',
  HELP = 'HELP',
  STOPS = 'STOPS',
  WALLET = 'WALLET',
  GAMES = 'GAMES',
  REWARDS = 'REWARDS',
  TOURS = 'TOURS',
  GALLERY = 'GALLERY',
  CARBON_FOOTPRINT = 'CARBON_FOOTPRINT',
  LINGO = 'LINGO',
  TIMETABLE = 'TIMETABLE',
  AR = 'AR',
  PROFILE = 'PROFILE',
  FAVOURITES = 'FAVOURITES',
  PERMISSIONS = 'PERMISSIONS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  CHAT = 'CHAT',
  FARE_CALCULATOR = 'FARE_CALCULATOR',
  COMMUTER_TOOLS = 'COMMUTER_TOOLS',
}

export interface CommunityReport {
  busId: string;
  type: 'Crowded' | 'Skipped Stop' | 'Driver Behavior' | 'Vehicle Issue' | 'Other';
  message: string;
  timestamp: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  timestamp: string;
}

export interface Pass {
  type: 'Daily' | 'Weekly' | 'Monthly';
  validUntil: string;
}

// --- Rewards & Gamification Types ---

export interface Contact {
  id: string;
  name: string;
  phone: string;
}

export interface UserProfile {
  name: string;
  email?: string;
  avatarUrl?: string;
  points: number;
  level: number;
  dailyStreak: number;
  lastLogin: string;
  mostUsedRoute: string;
  homeDepot?: string;
  commuterType?: 'Student' | 'Regular' | 'Senior' | 'Tourist';
  totalDistance: number;
  steps: number;
  joinDate?: string;
  contacts: Contact[];
  // New fields
  bio?: string;
  location?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: string;
  homeAddress?: string;
  workAddress?: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  avatar: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface Team {
  name: string;
  points: number;
  members: number;
}

// --- Community Tours Types ---

export interface TourStep {
  title: string;
  busRoute: string;
  description: string;
}

export interface Tour {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  steps: TourStep[];
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  rating: number;
}

// --- Community Gallery Types ---

export interface CommunityImage {
    id: string;
    type: 'bus' | 'stop';
    imageUrl: string;
    title: string;
    author: string;
    likes: number;
}

// --- Chat Types ---

export type MessageType = 'text' | 'image' | 'audio' | 'poll' | 'system';

export interface PollOption {
    id: string;
    text: string;
    votes: number;
}

export interface Message {
    id: string;
    sender: string;
    isMe: boolean;
    type: MessageType;
    content?: string;
    timestamp: string;
    pollData?: {
        question: string;
        options: PollOption[];
        totalVotes: number;
        userVotedOptionId?: string;
    };
    audioDuration?: string;
    reactions?: Record<string, number>; // emoji -> count
}

export interface ChatChannel {
    id: string;
    name: string;
    type: 'bus' | 'stop';
    participants: number;
    pinnedMessage?: string;
}

// --- Dashboard Types ---
export interface DashboardData {
  userName: string;
  smartAlert?: {
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success';
  };
  upcomingEvent?: {
    title: string;
    location: string;
    time: string;
  };
  recentSearches: Array<{
    id: string;
    from: string;
    to: string;
    date: string;
  }>;
  savedPlaces: {
    home?: string;
    work?: string;
  };
  favouriteBuses?: Bus[];
}