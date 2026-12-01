import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Footer } from './components/Footer';
import { AIAssistantModal } from './components/AIAssistantModal';
import { AuthModal } from './components/AuthModal';
import { AuthPage } from './components/AuthPage';
import { GitHubModal } from './components/GitHubModal';

// Reference Screens & Core Pages
import { HomePage } from './pages/HomePage';
import { LiveAirfareIndexPage } from './pages/LiveAirfareIndexPage';
import { VerifiedRAFIPage } from './pages/VerifiedRAFIPage';
import { FlightSearchPage } from './pages/FlightSearchPage';
import { RouteAnalysisPage } from './pages/RouteAnalysisPage';
import { AirlinesDirectoryPage } from './pages/AirlinesDirectoryPage';
import { AirportsDirectoryPage } from './pages/AirportsDirectoryPage';
import { TrendsInsightsPage } from './pages/TrendsInsightsPage';
import { HistoricalDataPage } from './pages/HistoricalDataPage';
import { HolidayPackagesPage } from './pages/HolidayPackagesPage';
import { Nearby5kmPage } from './pages/Nearby5kmPage';
import { SmartBudgetAIPage } from './pages/SmartBudgetAIPage';
import { PriceAlertsPage } from './pages/PriceAlertsPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { SearchHistoryPage } from './pages/SearchHistoryPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { MobileAppPreviewPage } from './pages/MobileAppPreviewPage';

// Discovery & Intelligence Pages
import { AirfareIndexPage } from './pages/AirfareIndexPage';
import { AirfareAnalyticsPage } from './pages/AirfareAnalyticsPage';
import { PricePredictionPage } from './pages/PricePredictionPage';
import { FlightStatusPage } from './pages/FlightStatusPage';
import { ExploreIndiaPage } from './pages/ExploreIndiaPage';
import { LocalMobilityPage } from './pages/LocalMobilityPage';
import { TempleExplorerPage } from './pages/TempleExplorerPage';
import { TempleEssentialsPage } from './pages/TempleEssentialsPage';
import { WhatsAppCenterPage } from './pages/WhatsAppCenterPage';
import { ReportsPage } from './pages/ReportsPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { UserDashboardPage } from './pages/UserDashboardPage';

import { UserProfile } from './types';
import { Sparkles, X } from 'lucide-react';

const AUTH_STORAGE_KEY = 'aeropulse_auth_session';

function loadSavedUser(): UserProfile | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.user?.email && parsed?.token) {
      return parsed.user as UserProfile;
    }
  } catch {
    // Ignore corrupted storage
  }
  return null;
}

export function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(loadSavedUser);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [isGitHubModalOpen, setIsGitHubModalOpen] = useState(false);

  const handleAuthSuccess = (user: UserProfile, token: string) => {
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user, token }));
    } catch {
      // Ignore storage quota errors
    }
    setCurrentUser(user);
    setCurrentTab('home');
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setCurrentUser(null);
    setCurrentTab('home');
  };

  // Cross-page state transfers
  const [selectedNearbyAirport, setSelectedNearbyAirport] = useState<string>('DEL');
  const [flightSearchParams, setFlightSearchParams] = useState<{
    origin: string;
    destination: string;
    travelDate: string;
    cabinClass: string;
  }>({
    origin: 'DEL',
    destination: 'BOM',
    travelDate: '2026-10-20',
    cabinClass: 'economy',
  });

  const [selectedTempleForEssentials, setSelectedTempleForEssentials] = useState<string>('');
  const [alertRouteParams, setAlertRouteParams] = useState<{ origin: string; dest: string; fare: number }>({
    origin: 'DEL',
    dest: 'BOM',
    fare: 3500,
  });

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileSidebarOpen(false);
  }, [currentTab]);

  const handleSearchFromHome = (params: { origin: string; destination: string; travelDate: string; cabinClass: string }) => {
    setFlightSearchParams(params);
    setCurrentTab('search-flights');
  };

  const handleSelectNearbyFromAirport = (airportCode: string) => {
    setSelectedNearbyAirport(airportCode);
    setCurrentTab('nearby-5km');
  };

  const handleSelectFlightsFromAirport = (airportCode: string) => {
    setFlightSearchParams({
      origin: airportCode,
      destination: airportCode === 'DEL' ? 'BOM' : 'DEL',
      travelDate: '2026-10-25',
      cabinClass: 'economy',
    });
    setCurrentTab('search-flights');
  };

  const handleSelectTempleForShops = (templeId: string) => {
    setSelectedTempleForEssentials(templeId);
    setCurrentTab('temple-essentials');
  };

  const handleCreateAlertForRoute = (origin: string, dest: string, fare: number) => {
    setAlertRouteParams({ origin, dest, fare: Math.round(fare * 0.95) });
    setCurrentTab('price-alerts');
  };

  if (!currentUser) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen flex bg-[#F5F8FC] text-[#172B45] selection:bg-[#2563EB] selection:text-white font-sans antialiased">
      {/* Desktop Persistent Left Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentUser={currentUser}
        className="hidden lg:flex"
      />

      {/* Mobile Sidebar Overlay Drawer */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden animate-in fade-in">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsMobileSidebarOpen(false)}
          ></div>
          <div className="relative w-72 max-w-[85vw] h-full z-10 flex">
            <Sidebar
              currentTab={currentTab}
              onSelectTab={(tab) => {
                setCurrentTab(tab);
                setIsMobileSidebarOpen(false);
              }}
              currentUser={currentUser}
              className="w-full shadow-2xl"
            />
            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="absolute top-4 right-[-44px] p-2 bg-slate-900 text-white rounded-r-xl shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Telemetry & Controls Bar */}
        <TopBar
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthModalOpen(true)}
          onLogout={handleLogout}
          onRefreshData={() => {}}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onOpenGitHubModal={() => setIsGitHubModalOpen(true)}
        />

        {/* Dynamic Page Views */}
        <main className="flex-1">
          {/* Reference Screen 1: Home */}
          {currentTab === 'home' && (
            <HomePage
              onSearchFlights={handleSearchFromHome}
              onNavigateTab={setCurrentTab}
              onOpenChat={() => setIsChatModalOpen(true)}
            />
          )}

          {/* Reference Screen 2: Live Airfare Index */}
          {currentTab === 'live-index' && (
            <LiveAirfareIndexPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 3: Verified RAFI */}
          {currentTab === 'verified-rafi' && (
            <VerifiedRAFIPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 4: Search Flights */}
          {(currentTab === 'search-flights' || currentTab === 'flights') && (
            <FlightSearchPage
              initialOrigin={flightSearchParams.origin}
              initialDestination={flightSearchParams.destination}
              initialDate={flightSearchParams.travelDate}
              initialCabin={flightSearchParams.cabinClass}
              onCreateAlertForRoute={handleCreateAlertForRoute}
              onBackToDashboard={() => setCurrentTab('home')}
              onSelectNearby5km={handleSelectNearbyFromAirport}
            />
          )}

          {/* Reference Screen 5: Route Analysis */}
          {currentTab === 'route-analysis' && (
            <RouteAnalysisPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 6: Airlines Directory */}
          {currentTab === 'airlines' && (
            <AirlinesDirectoryPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 7: Airports Directory */}
          {currentTab === 'airports' && (
            <AirportsDirectoryPage
              onBackToDashboard={() => setCurrentTab('home')}
              onSelectNearby5km={handleSelectNearbyFromAirport}
              onSelectFlightsFrom={handleSelectFlightsFromAirport}
            />
          )}

          {/* Reference Screen 8: Trends & Insights */}
          {currentTab === 'trends' && (
            <TrendsInsightsPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 9: Historical Data */}
          {currentTab === 'historical' && (
            <HistoricalDataPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 10: Holiday Packages [NEW] */}
          {currentTab === 'holiday-packages' && (
            <HolidayPackagesPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 11: Nearby 5km [NEW] */}
          {currentTab === 'nearby-5km' && (
            <Nearby5kmPage
              initialAirportCode={selectedNearbyAirport}
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 12: Smart Budget AI [NEW] */}
          {currentTab === 'smart-budget-ai' && (
            <SmartBudgetAIPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 13: Price Alerts */}
          {currentTab === 'price-alerts' && (
            <PriceAlertsPage
              initialOrigin={alertRouteParams.origin}
              initialDest={alertRouteParams.dest}
              initialTarget={alertRouteParams.fare}
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 14: Saved Trips */}
          {currentTab === 'saved-trips' && (
            <SavedTripsPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 15: Search History */}
          {currentTab === 'search-history' && (
            <SearchHistoryPage
              onBackToDashboard={() => setCurrentTab('home')}
              onSearchAgain={(orig, dest, date, cabin) => {
                setFlightSearchParams({ origin: orig, destination: dest, travelDate: date, cabinClass: cabin });
                setCurrentTab('search-flights');
              }}
            />
          )}

          {/* Reference Screen 16: Admin Dashboard */}
          {currentTab === 'admin' && (
            <AdminDashboardPage
              onBackToDashboard={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Reference Screen 17: Mobile App View [APP] */}
          {currentTab === 'mobile-app-preview' && (
            <MobileAppPreviewPage
              onSwitchToDesktop={() => setCurrentTab('home')}
              onNavigateTab={setCurrentTab}
            />
          )}

          {/* Additional Intelligence & Discovery Pages */}
          {currentTab === 'temple-explorer' && (
            <TempleExplorerPage
              onSelectTempleForShops={handleSelectTempleForShops}
              onNavigateTab={setCurrentTab}
            />
          )}

          {currentTab === 'temple-essentials' && (
            <TempleEssentialsPage
              initialTempleId={selectedTempleForEssentials}
              onBack={() => setCurrentTab('temple-explorer')}
            />
          )}

          {currentTab === 'local-mobility' && (
            <LocalMobilityPage onBack={() => setCurrentTab('home')} />
          )}

          {currentTab === 'whatsapp-center' && <WhatsAppCenterPage />}

          {currentTab === 'reports' && <ReportsPage />}

          {currentTab === 'methodology' && <MethodologyPage />}

          {currentTab === 'airfare-index' && <AirfareIndexPage />}

          {currentTab === 'airfare-analytics' && <AirfareAnalyticsPage />}

          {currentTab === 'predictions' && <PricePredictionPage />}

          {currentTab === 'flight-status' && <FlightStatusPage />}

          {currentTab === 'explore-india' && (
            <ExploreIndiaPage
              onSearchFlightsToDestination={(dest) => {
                setFlightSearchParams({
                  origin: 'DEL',
                  destination: dest,
                  travelDate: '2026-10-25',
                  cabinClass: 'economy',
                });
                setCurrentTab('search-flights');
              }}
            />
          )}

          {currentTab === 'account' && currentUser && (
            <UserDashboardPage
              user={currentUser}
              onLogout={handleLogout}
              onNavigateTab={setCurrentTab}
            />
          )}
        </main>

        {/* Global Footer */}
        <Footer onSelectTab={setCurrentTab} />

        {/* Floating AeroPulse AI Assistant Bubble */}
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsChatModalOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 bg-[#0A192F] hover:bg-[#2563EB] text-white font-bold text-xs rounded-full shadow-2xl transition-all hover:scale-105 border border-sky-400/30 cursor-pointer group"
            title="Ask AeroPulse AI about flight fares, index trends, or temple darshans"
          >
            <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="hidden sm:inline">Ask AeroPulse AI</span>
          </button>
        </div>

        {/* Modals */}
        <AIAssistantModal
          isOpen={isChatModalOpen}
          onClose={() => setIsChatModalOpen(false)}
          onNavigateToTab={(tab) => setCurrentTab(tab)}
        />

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />

        <GitHubModal
          isOpen={isGitHubModalOpen}
          onClose={() => setIsGitHubModalOpen(false)}
        />
      </div>
    </div>
  );
}

export default App;
