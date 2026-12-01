import {
  Airport,
  Airline,
  FlightOffer,
  AirfareIndexPoint,
  RouteIndexWeight,
  PricePredictionResult,
  FlightStatusRecord,
  PriceAlert,
  Destination,
  Temple,
  TempleStore,
  MobilityOption,
  UserProfile,
} from '../types';

export class ApiError extends Error {
  status: number;
  code?: string;
  exists?: boolean;
  alreadyExists?: boolean;

  constructor(
    message: string,
    status: number,
    details?: { code?: string; exists?: boolean; alreadyExists?: boolean }
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = details?.code;
    this.exists = details?.exists;
    this.alreadyExists = details?.alreadyExists;
  }
}

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new ApiError(
      errorBody.message || `API error: ${res.status} ${res.statusText}`,
      res.status,
      {
        code: errorBody.code,
        exists: errorBody.exists,
        alreadyExists: errorBody.alreadyExists,
      }
    );
  }
  return res.json();
}

export const api = {
  // System Health
  getHealth: () => fetchJson<{ status: string; uptimeSeconds: number; database: any; integrations: any }>('/api/health'),

  // Airports & Airlines
  getAirports: () => fetchJson<{ data: Airport[] }>('/api/airports'),
  getAirlines: () => fetchJson<{ data: Airline[] }>('/api/airlines'),
  getPopularRoutes: () => fetchJson<{ data: any[] }>('/api/popular-routes'),

  // Flights
  searchFlights: (params: { origin: string; destination: string; travelDate: string; cabinClass?: string }) =>
    fetchJson<{
      data: FlightOffer[];
      marketSummary: { lowestFare: number; averageFare: number; highestFare: number; fastestDurationMins: number };
      timestamp: string;
    }>('/api/flights/search', {
      method: 'POST',
      body: JSON.stringify(params),
    }),

  // Airfare Index
  getAirfareIndex: () =>
    fetchJson<{
      currentLaspeyresIndex: number;
      baseYear: string;
      currentAverageFare: number;
      minimumObservedFare: number;
      maximumObservedFare: number;
      dailyChangePercent: number;
      weeklyChangePercent: number;
      monthlyChangePercent: number;
      yearlyChangePercent: number;
      historicalSeries: AirfareIndexPoint[];
      routeWeights: RouteIndexWeight[];
      methodology: { formula: string; description: string; basePeriod: string; weightsSource: string; outlierTrimming: string };
    }>('/api/airfare-index'),

  // Airfare Analytics
  getAirfareAnalytics: () =>
    fetchJson<{
      advanceBookingCurve: { daysAdvance: number; indexMultiplier: number; avgFare: number; advice: string }[];
      weekdayVsWeekendVariance: { day: string; avgFare: number; trafficNote: string }[];
      airlinePricingBehavior: { airline: string; marketShare: string; dynamicAggressiveness: string; lastMinuteMarkup: string; reliabilityScore: number }[];
      surgeAlerts: { corridor: string; surgeLevel: string; reason: string; recommendation: string }[];
    }>('/api/airfare-analytics'),

  // Predictions
  getPrediction: (params: { origin: string; destination: string; travelDate: string }) =>
    fetchJson<PricePredictionResult>('/api/predictions', {
      method: 'POST',
      body: JSON.stringify(params),
    }),

  // Flight Status
  getFlightStatus: (query?: string) =>
    fetchJson<{ data: FlightStatusRecord[] }>(`/api/flight-status${query ? `?q=${encodeURIComponent(query)}` : ''}`),

  // Price Alerts
  getPriceAlerts: () => fetchJson<{ data: PriceAlert[] }>('/api/price-alerts'),
  createPriceAlert: (alert: { origin: string; destination: string; travelDate: string; targetFare: number; channel: string; phoneNumber?: string; email?: string }) =>
    fetchJson<{ success: boolean; data: PriceAlert; message: string }>('/api/price-alerts', {
      method: 'POST',
      body: JSON.stringify(alert),
    }),
  deletePriceAlert: (id: string) => fetchJson<{ success: boolean }>(`/api/price-alerts/${id}`, { method: 'DELETE' }),
  triggerPriceAlertTest: (id: string) => fetchJson<{ success: boolean; message: string; alert: PriceAlert }>(`/api/price-alerts/${id}/trigger`, { method: 'POST' }),

  // Chatbot (AeroPulse AI)
  sendChatMessage: (message: string, history?: any[]) =>
    fetchJson<{ reply: string; citations?: string[]; suggestedActions?: string[] }>('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message, history }),
    }),

  // WhatsApp Center
  getWhatsAppStatus: () => fetchJson<any>('/api/whatsapp/status'),
  sendWhatsAppTest: (phone: string, template: string) =>
    fetchJson<any>('/api/whatsapp/send-test', {
      method: 'POST',
      body: JSON.stringify({ phone, template }),
    }),

  // Destinations (Explore India)
  getDestinations: () => fetchJson<{ data: Destination[] }>('/api/destinations'),

  // Temples & Stores
  getTemples: () => fetchJson<{ data: Temple[] }>('/api/temples'),
  getTempleStores: (templeId?: string) =>
    fetchJson<{ data: TempleStore[] }>(`/api/temple-stores${templeId ? `?templeId=${encodeURIComponent(templeId)}` : ''}`),

  // Mobility
  getMobility: (airportCode?: string) =>
    fetchJson<{ data: MobilityOption[] }>(`/api/mobility${airportCode ? `?airportCode=${encodeURIComponent(airportCode)}` : ''}`),

  // Reports
  getAirfareReport: () => fetchJson<any>('/api/reports/airfare-index'),

  // Admin
  getAdminMetrics: () => fetchJson<any>('/api/admin/metrics'),
  triggerDataSync: () => fetchJson<any>('/api/admin/sync-data', { method: 'POST' }),

  // Auth
  checkEmail: (email: string) =>
    fetchJson<{ success: boolean; exists: boolean; email: string }>('/api/auth/check-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  login: (credentials: { email: string; password: string }) =>
    fetchJson<{ success: boolean; exists: boolean; token: string; user: UserProfile; message?: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  register: (payload: { name: string; email: string; phoneNumber?: string; password: string }) =>
    fetchJson<{ success: boolean; alreadyExists?: boolean; token: string; user: UserProfile; message: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
