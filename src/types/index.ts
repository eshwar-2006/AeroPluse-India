export type CabinClass = 'economy' | 'premium_economy' | 'business' | 'first';
export type TripType = 'one_way' | 'round_trip';

export interface Airport {
  code: string;
  name: string;
  city: string;
  state: string;
  country: string;
  terminalCount: number;
  isInternational: boolean;
  latitude: number;
  longitude: number;
}

export interface Airline {
  code: string;
  name: string;
  callsign: string;
  logo: string;
  rating: number;
  fleetSize: number;
  country: string;
}

export interface FlightOffer {
  id: string;
  flightNumber: string;
  airlineCode: string;
  airlineName: string;
  origin: Airport;
  destination: Airport;
  departureTime: string; // ISO or HH:mm
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  stopAirports?: string[];
  aircraft: string;
  cabinClass: CabinClass;
  baseFare: number;
  taxes: number;
  totalFare: number;
  availableSeats: number;
  baggageCheckInKg: number;
  baggageCabinKg: number;
  isRefundable: boolean;
  source: string;
  timestamp: string;
  historicalTrend: 'falling' | 'stable' | 'rising';
  stopDetails?: string;
  bookingUrl?: string;
}

export interface AirfareIndexPoint {
  date: string;
  month: string;
  nationalIndex: number;
  metroCorridorsIndex: number;
  tier2CorridorsIndex: number;
  averageFare: number;
  inflationYoY: number;
}

export interface RouteIndexWeight {
  route: string;
  origin: string;
  destination: string;
  basePriceP0: number;
  currentPricePt: number;
  weightQ0: number; // Passenger share weight percentage
  laspeyresIndex: number;
  volatilityIndex: number;
  trafficVolumeCategory: 'Trunk' | 'High' | 'Medium' | 'Regional';
}

export interface PricePredictionResult {
  corridor: string;
  travelDate: string;
  currentObservedFare: number;
  predictedLowestFare: number;
  predictedPeakFare: number;
  confidenceScore: number; // 0 - 100%
  recommendation: 'BUY_NOW' | 'WAIT_FEW_DAYS' | 'HIGH_SURGE_RISK';
  recommendationReason: string;
  optimalBookingDaysAdvance: number;
  historicalVolatility: number;
  uncertaintyRange: number;
  modelType: string;
  lastRetrained: string;
  priceTrajectory: { dayOffset: number; date: string; expectedFare: number; lowerBand: number; upperBand: number }[];
}

export interface FlightStatusRecord {
  flightNumber: string;
  airline: string;
  originCode: string;
  originCity: string;
  destinationCode: string;
  destinationCity: string;
  scheduledDeparture: string;
  estimatedDeparture: string;
  actualDeparture?: string;
  scheduledArrival: string;
  estimatedArrival: string;
  actualArrival?: string;
  status: 'SCHEDULED' | 'BOARDING' | 'DEPARTED' | 'ON_TIME' | 'DELAYED' | 'LANDED' | 'CANCELLED';
  terminal: string;
  gate: string;
  baggageBelt: string;
  delayMinutes: number;
  aircraft: string;
  lastUpdated: string;
}

export interface PriceAlert {
  id: string;
  userId: string;
  origin: string;
  destination: string;
  travelDate: string;
  targetFare: number;
  currentFare: number;
  channel: 'whatsapp' | 'email' | 'both';
  phoneNumber?: string;
  email?: string;
  isActive: boolean;
  createdAt: string;
  lastTriggered?: string;
  triggerCount: number;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'North-East';
  category: 'Heritage' | 'Spiritual' | 'Hill Station' | 'Beaches' | 'Nature & Wildlife' | 'Culture & Food';
  nearestAirport: string;
  airportDistanceKm: number;
  description: string;
  bestTimeToVisit: string;
  topAttractions: string[];
  localFoodSpecialties: string[];
  estimatedVisitDurationDays: number;
  averageDailyBudgetInr: number;
  tagline: string;
}

export interface TempleCabOption {
  id: string;
  provider: 'Uber' | 'Ola' | 'Airport Prepaid Taxi' | 'MakeMyTrip Outstation' | 'State RTC AC Bus';
  vehicleType: string;
  estimatedFareInr: number;
  fareRangeText: string;
  roundTripWithWaitInr?: number;
  eta: string;
  pickupZone: string;
  rating: number;
  perks: string[];
  bookingUrl: string;
  bookingType: 'app' | 'counter' | 'portal';
  contactPhone?: string;
}

export interface Temple {
  id: string;
  name: string;
  state: string;
  city: string;
  presidingDeity: string;
  nearestAirport: string;
  airportDistanceKm: number;
  historicalEra: string;
  darshanTimings: string;
  specialSevas: string[];
  dressCode: string;
  entryFee: string;
  description: string;
  nearbyAttractions: string[];
  travelTips: string;
  onlineDarshanBookingUrl?: string;
  locationAddress?: string;
  coordinates?: { lat: number; lng: number };
  googleMapsUrl?: string;
  routeHighlights?: string[];
  estimatedDriveTime?: string;
  cabOptions?: TempleCabOption[];
}

export interface TempleStore {
  id: string;
  templeId: string;
  templeName: string;
  storeName: string;
  category: 'Pooja Materials' | 'Fresh Flowers' | 'Prasadam & Sweets' | 'Traditional Attire' | 'Spiritual Accessories';
  address: string;
  operatingHours: string;
  phone: string;
  verifiedBadge: boolean;
  specialtyItems: string[];
  rating: number;
}

export interface TravelAppBookingLink {
  name: string;
  badge: string;
  url: string;
  colorScheme: 'black' | 'yellow' | 'blue' | 'green' | 'red';
  tagline: string;
}

export interface MobilityOption {
  id: string;
  airportCode: string;
  serviceType: 'Prepaid Taxi' | 'Airport Express Metro' | 'Electric Shuttle Bus' | 'App-Based Cab (Uber/Ola)' | 'Bike Taxi (Rapido)';
  providerName: string;
  pickupLocation: string;
  baseFareInr: number;
  farePerKmInr: number;
  estimatedAverageDurationMins: number;
  bookingMethod: 'Counter' | 'App' | 'Smart Card' | 'Onboard';
  operatingHours: string;
  contactOrLink: string;
  highlights: string[];
  directBookingUrl?: string;
  travelApps?: TravelAppBookingLink[];
  contactPhone?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phoneNumber?: string;
  role: 'user' | 'admin';
  whatsappSubscribed: boolean;
  savedRoutes: string[];
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: string[];
  suggestedActions?: string[];
}

export interface HolidayPackage {
  id: string;
  title: string;
  destination: string;
  category: 'Beach Holidays' | 'Family Trips' | 'Weekend Getaways' | 'Hill Stations' | 'International Holidays' | 'Budget Holidays';
  duration: string; // e.g. "4D / 3N"
  rating: number;
  reviewCount: number;
  description: string;
  tags: string[];
  inclusions: string[];
  estimatedFlightFareInr: number;
  startingPriceInr: number;
  imageUrl?: string;
}

export interface NearbyPlace {
  id: string;
  airportCode: string;
  name: string;
  type: 'hotel' | 'restaurant';
  distanceKm: number;
  bearingDeg: number; // for radar map plotting
  address: string;
  rating: number;
  priceLevel: 'Budget' | 'Moderate' | 'Luxury';
  priceEstimate: string;
  cuisineOrCategory: string;
  phone?: string;
  bookingUrl?: string;
  subtitle?: string;
  imageUrl?: string;
  tags?: string[];
}

export interface AreaSpecialty {
  airportCode: string;
  cityName: string;
  state: string;
  heroTagline: string;
  culinaryDelicacies: {
    name: string;
    description: string;
    famousSpots: string;
    mustTry: boolean;
  }[];
  localHandicraftsAndSouvenirs: {
    item: string;
    description: string;
    giTagged: boolean;
    recommendedMarket: string;
  }[];
  departureTransitGuide: {
    metroConnectivity: string;
    appCabZone: string;
    prepaidTaxiFareEstimate: string;
    interTerminalTransit: string;
    cloakroomLuggageFacility: string;
    insiderAdvice: string;
  };
}

export interface ExclusiveTempleIdol {
  id: string;
  name: string;
  deity: string;
  templeName: string;
  location: string;
  nearestAirportCode: string;
  airportDistanceKm: number;
  materialAndForm: string;
  exclusivityReason: string;
  historicalSignificance: string;
  darshanTimings: string;
  sacredPrasadam: string;
  bookingUrl?: string;
}

export interface SmartBudgetPlan {
  tierName: 'Pocket-Friendly Saver' | 'Balanced Smart Value' | 'Premium Comfort Experience';
  totalCostInr: number;
  budgetDeltaInr: number; // negative for deficit, positive for surplus
  isRecommended: boolean;
  flightOption: { airline: string; flightNumber: string; fareInr: number; stops: string };
  hotelOption: { name: string; stars: number; distanceKm: number; costPerNightInr: number; totalHotelCostInr: number };
  diningEstimateInr: number;
  localTransportEstimateInr: number;
  keyPerks: string[];
}

export interface SavedTripItem {
  id: string;
  userId: string;
  type: 'flight' | 'package' | 'hotel';
  title: string;
  subtitle: string;
  details: string;
  priceInr: number;
  tag: string;
  dateAdded: string;
  bookingUrl?: string;
}

export interface SearchHistoryItem {
  id: string;
  route: string;
  origin: string;
  destination: string;
  travelDate: string;
  passengers: number;
  cabinClass: string;
  timeAgo: string;
  lowestFareAtSearchInr: number;
}

export interface LiveBookingTick {
  id: string;
  flightCode: string;
  route: string;
  fareInr: number;
  seatClass: string;
  timeAgo: string;
}

export interface IngestionJobTask {
  jobId: string;
  routeSweep: string;
  recordsAdded: number;
  executionTimeSec: number;
  timestamp: string;
  status: 'Success' | 'Warning' | 'Running';
}

