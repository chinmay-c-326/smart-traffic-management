import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Navigation,
  MapPin,
  Clock,
  Route,
  DollarSign,
  Zap,
  AlertTriangle,
  CheckCircle,
  Car,
  Bus,
  Bike,
  TrendingUp,
  Timer,
  Fuel,
  Shield,
} from "lucide-react";

interface RouteOption {
  id: string;
  name: string;
  distance: string;
  duration: string;
  traffic: "light" | "moderate" | "heavy";
  cost: string;
  mode: "car" | "bus" | "bike" | "mixed";
  highlights: string[];
  trafficPercentage: number;
}

interface SavedRoute {
  id: string;
  source: string;
  destination: string;
  selectedRoute: RouteOption;
  timestamp: number;
}

interface RoutePlannerProps {
  onRouteSave: (route: SavedRoute) => void;
  savedRoutes: SavedRoute[];
  personaName: string;
}

export function RoutePlanner({ onRouteSave, savedRoutes, personaName }: RoutePlannerProps) {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);

  // Mock traffic data generator
  const generateRoutes = (from: string, to: string): RouteOption[] => {
    const baseRoutes: RouteOption[] = [
      {
        id: "route-1",
        name: "Highway Express",
        distance: "12.4 mi",
        duration: "18 mins",
        traffic: "light",
        cost: "$2.50",
        mode: "car",
        highlights: ["Fastest route", "Toll road", "Well lit"],
        trafficPercentage: 25,
      },
      {
        id: "route-2",
        name: "Main Street Route",
        distance: "10.8 mi",
        duration: "32 mins",
        traffic: "heavy",
        cost: "$0.00",
        mode: "car",
        highlights: ["No tolls", "Heavy traffic", "Multiple signals"],
        trafficPercentage: 85,
      },
      {
        id: "route-3",
        name: "Public Transit",
        distance: "11.2 mi",
        duration: "45 mins",
        traffic: "light",
        cost: "$1.75",
        mode: "bus",
        highlights: ["Budget friendly", "2 transfers", "Student discount"],
        trafficPercentage: 20,
      },
      {
        id: "route-4",
        name: "Scenic Bike Path",
        distance: "9.5 mi",
        duration: "48 mins",
        traffic: "light",
        cost: "$0.00",
        mode: "bike",
        highlights: ["Exercise", "Eco-friendly", "Dedicated lane"],
        trafficPercentage: 10,
      },
      {
        id: "route-5",
        name: "Multi-Modal Smart",
        distance: "10.1 mi",
        duration: "28 mins",
        traffic: "moderate",
        cost: "$1.25",
        mode: "mixed",
        highlights: ["Bike + Bus", "Optimized", "Time efficient"],
        trafficPercentage: 45,
      },
    ];

    // Randomize slightly for different searches
    return baseRoutes.map(route => ({
      ...route,
      duration: `${parseInt(route.duration) + Math.floor(Math.random() * 5)}mins`,
      trafficPercentage: Math.min(100, route.trafficPercentage + Math.floor(Math.random() * 15)),
    }));
  };

  const handleSearch = () => {
    if (source.trim() && destination.trim()) {
      const generatedRoutes = generateRoutes(source, destination);
      setRoutes(generatedRoutes);
      setShowResults(true);
      setSelectedRoute(null);
    }
  };

  const handleRouteSelect = (route: RouteOption) => {
    setSelectedRoute(route);
    const savedRoute: SavedRoute = {
      id: `saved-${Date.now()}`,
      source,
      destination,
      selectedRoute: route,
      timestamp: Date.now(),
    };
    onRouteSave(savedRoute);
  };

  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case "light":
        return "text-green-400";
      case "moderate":
        return "text-yellow-400";
      case "heavy":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const getTrafficBadge = (traffic: string) => {
    switch (traffic) {
      case "light":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "moderate":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "heavy":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case "car":
        return <Car className="w-5 h-5" />;
      case "bus":
        return <Bus className="w-5 h-5" />;
      case "bike":
        return <Bike className="w-5 h-5" />;
      case "mixed":
        return <Route className="w-5 h-5" />;
      default:
        return <Navigation className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Navigation className="w-5 h-5 text-cyan-400" />
            Find Your Best Route
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-400" />
              <Input
                placeholder="Enter source location..."
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-red-400" />
              <Input
                placeholder="Enter destination..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
          </div>
          <Button
            onClick={handleSearch}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            disabled={!source.trim() || !destination.trim()}
          >
            <Zap className="w-4 h-4 mr-2" />
            Find Routes with Live Traffic
          </Button>

          {/* Live Traffic Indicator */}
          <div className="flex items-center gap-2 text-sm text-white/80 p-3 bg-white/5 rounded-lg">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live traffic data active</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Results */}
      {showResults && routes.length > 0 && (
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Route className="w-5 h-5 text-purple-400" />
              Available Routes ({routes.length})
            </CardTitle>
            <p className="text-sm text-white/60">
              From {source} to {destination}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {routes.map((route) => (
              <div
                key={route.id}
                className={`p-4 rounded-lg border transition-all ${selectedRoute?.id === route.id
                    ? "bg-cyan-500/20 border-cyan-500/50"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getTrafficBadge(route.traffic)}`}>
                      {getModeIcon(route.mode)}
                    </div>
                    <div>
                      <h4 className="font-medium">{route.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getTrafficBadge(route.traffic)}>
                          {route.traffic} traffic
                        </Badge>
                        <span className="text-xs text-white/60 capitalize">{route.mode}</span>
                      </div>
                    </div>
                  </div>
                  {selectedRoute?.id === route.id && (
                    <CheckCircle className="w-5 h-5 text-cyan-400" />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">{route.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-green-400" />
                    <span className="text-sm">{route.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">{route.cost}</span>
                  </div>
                </div>

                {/* Traffic Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-white/60 mb-1">
                    <span>Traffic Congestion</span>
                    <span>{route.trafficPercentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${route.traffic === "light"
                          ? "bg-green-400"
                          : route.traffic === "moderate"
                            ? "bg-yellow-400"
                            : "bg-red-400"
                        }`}
                      style={{ width: `${route.trafficPercentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {route.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-white/5 rounded-full text-white/70"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => handleRouteSelect(route)}
                  disabled={selectedRoute?.id === route.id}
                  className="w-full"
                  variant={selectedRoute?.id === route.id ? "secondary" : "default"}
                >
                  {selectedRoute?.id === route.id ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Selected & Saved
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Select This Route
                    </>
                  )}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Recent Searches */}
      {savedRoutes.length > 0 && (
        <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Timer className="w-5 h-5 text-orange-400" />
              Your Route History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {savedRoutes.slice(-3).reverse().map((saved) => (
              <div
                key={saved.id}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-3 h-3 text-green-400" />
                      <span className="text-sm">{saved.source}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span className="text-sm">{saved.destination}</span>
                    </div>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    {saved.selectedRoute.name}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-white/60">
                  <span>{saved.selectedRoute.duration}</span>
                  <span>•</span>
                  <span>{saved.selectedRoute.distance}</span>
                  <span>•</span>
                  <span className={getTrafficColor(saved.selectedRoute.traffic)}>
                    {saved.selectedRoute.traffic} traffic
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
