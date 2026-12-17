import { PersonaCard } from "./PersonaCard";
import { RoutePlanner } from "./RoutePlanner";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./Fallback/ImageWithFallback";
import {
  Car,
  LogOut,
  Users,
  BookOpen,
  Navigation,
  MapPin,
  Clock,
  Route,
  Zap,
  Shield,
  TrendingUp,
  Bus,
  Bike,
  DollarSign,
  BarChart3,
  Calendar,
  Settings,
  Bell,
  Smartphone,
  Fuel,
  Timer,
  Star,
  AlertTriangle
} from "lucide-react";

interface SavedRoute {
  id: string;
  source: string;
  destination: string;
  selectedRoute: any;
  timestamp: number;
}

interface PersonaViewProps {
  persona: any;
  onLogout: () => void;
  savedRoutes: SavedRoute[];
  onRouteSave: (route: SavedRoute) => void;
}

export function PersonaView({ persona, onLogout, savedRoutes, onRouteSave }: PersonaViewProps) {
  // Get persona-specific color schemes and data
  const getPersonaTheme = () => {
    switch (persona.name) {
      case "Maya Patel":
        return {
          primary: "from-emerald-600 to-teal-600",
          accent: "emerald",
          icon: <Navigation className="w-6 h-6" />,
          bgImage: "https://images.unsplash.com/photo-1709996916514-efa2f9f5d21e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYnVzJTIwc3RvcCUyMG5pZ2h0fGVufDF8fHx8MTc1ODYwNzAwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        };
      case "Khaleel Yogi":
        return {
          primary: "from-blue-600 to-cyan-600",
          accent: "blue",
          icon: <Car className="w-6 h-6" />,
          bgImage: "https://images.unsplash.com/photo-1752959828455-7bdeb06198b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGNhciUyMGRhc2hib2FyZCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU4NjA3MDEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        };
      case "Mathew Patil":
        return {
          primary: "from-orange-600 to-amber-600",
          accent: "orange",
          icon: <DollarSign className="w-6 h-6" />,
          bgImage: "https://images.unsplash.com/photo-1671834214729-0bc0561ec4f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdod2F5JTIwdHJhZmZpYyUyMG5pZ2h0fGVufDF8fHx8MTc1ODYwNzAwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        };
      default:
        return {
          primary: "from-purple-600 to-pink-600",
          accent: "purple",
          icon: <Car className="w-6 h-6" />,
          bgImage: ""
        };
    }
  };

  const theme = getPersonaTheme();

  // Check if this is a pre-populated demo user or a new user
  const isDemoUser = ["Maya Patel", "Khaleel Yogi", "Mathew Patil"].includes(persona.name);

  // Calculate dynamic metrics from saved routes
  const calculateDynamicMetrics = () => {
    if (savedRoutes.length === 0) {
      return {
        todayTrips: 0,
        timeSpent: "0m",
        moneySaved: "$0.00",
        totalCost: "$0.00",
        efficiency: 0,
        weeklyGoal: 90,
        nextBus: "No routes yet",
        safetyScore: 0,
        transportBreakdown: {
          car: 0,
          bus: 0,
          bike: 0,
          mixed: 0
        }
      };
    }

    // Calculate today's trips (last 24 hours)
    const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
    const todayRoutes = savedRoutes.filter(route => route.timestamp > oneDayAgo);

    // Calculate total time spent
    let totalMinutes = 0;
    savedRoutes.forEach(route => {
      const duration = parseInt(route.selectedRoute.duration);
      if (!isNaN(duration)) {
        totalMinutes += duration;
      }
    });

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const timeSpent = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    // Calculate total cost
    let totalCost = 0;
    savedRoutes.forEach(route => {
      const cost = parseFloat(route.selectedRoute.cost.replace('$', ''));
      if (!isNaN(cost)) {
        totalCost += cost;
      }
    });

    // Calculate money saved (comparing to average ride-sharing cost of $5 per trip)
    const averageRideShareCost = savedRoutes.length * 5;
    const moneySaved = Math.max(0, averageRideShareCost - totalCost);

    // Calculate efficiency based on traffic conditions chosen
    let efficiencySum = 0;
    savedRoutes.forEach(route => {
      const traffic = route.selectedRoute.traffic;
      if (traffic === "light") efficiencySum += 95;
      else if (traffic === "moderate") efficiencySum += 75;
      else efficiencySum += 50;
    });
    const efficiency = savedRoutes.length > 0 ? Math.round(efficiencySum / savedRoutes.length) : 0;

    // Calculate safety score (based on route choices)
    let safetySum = 0;
    savedRoutes.forEach(route => {
      const traffic = route.selectedRoute.traffic;
      const mode = route.selectedRoute.mode;
      let routeSafety = 85; // base score
      if (traffic === "light") routeSafety += 10;
      else if (traffic === "heavy") routeSafety -= 10;
      if (mode === "bus" || mode === "mixed") routeSafety += 5;
      safetySum += routeSafety;
    });
    const safetyScore = savedRoutes.length > 0 ? Math.min(100, Math.round(safetySum / savedRoutes.length)) : 0;

    // Calculate transport mode breakdown
    const transportBreakdown = {
      car: 0,
      bus: 0,
      bike: 0,
      mixed: 0
    };
    savedRoutes.forEach(route => {
      const mode = route.selectedRoute.mode;
      if (mode in transportBreakdown) {
        transportBreakdown[mode as keyof typeof transportBreakdown]++;
      }
    });

    return {
      todayTrips: todayRoutes.length,
      timeSpent,
      moneySaved: `$${moneySaved.toFixed(2)}`,
      totalCost: `$${totalCost.toFixed(2)}`,
      efficiency,
      weeklyGoal: 90,
      nextBus: todayRoutes.length > 0 ? "Route active" : "No routes today",
      safetyScore,
      transportBreakdown
    };
  };

  const getDemoMetrics = () => {
    switch (persona.name) {
      case "Maya Patel":
        return {
          todayTrips: 4,
          timeSpent: "2h 15m",
          moneySaved: "$12.50",
          totalCost: "$7.00",
          efficiency: 85,
          weeklyGoal: 90,
          nextBus: "7 mins",
          safetyScore: 94,
          transportBreakdown: { car: 25, bus: 60, bike: 10, mixed: 5 }
        };
      case "Khaleel Yogi":
        return {
          todayTrips: 3,
          timeSpent: "1h 45m",
          moneySaved: "$8.75",
          totalCost: "$6.25",
          efficiency: 92,
          weeklyGoal: 95,
          nextBus: "Route optimized",
          safetyScore: 96,
          transportBreakdown: { car: 60, bus: 15, bike: 20, mixed: 5 }
        };
      case "Mathew Patil":
        return {
          todayTrips: 5,
          timeSpent: "2h 45m",
          moneySaved: "$18.25",
          totalCost: "$6.75",
          efficiency: 78,
          weeklyGoal: 85,
          nextBus: "12 mins",
          safetyScore: 89,
          transportBreakdown: { car: 15, bus: 50, bike: 25, mixed: 10 }
        };
      default:
        return calculateDynamicMetrics();
    }
  };

  const metrics = isDemoUser ? getDemoMetrics() : calculateDynamicMetrics();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <ImageWithFallback
          src={theme.bgImage}
          alt="Traffic background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Traffic Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-yellow-400 animate-pulse">
          <Navigation className="w-8 h-8" />
        </div>
        <div className="absolute top-32 right-16 text-green-400 animate-bounce">
          <MapPin className="w-6 h-6" />
        </div>
        <div className="absolute bottom-40 left-20 text-cyan-400 animate-pulse">
          <Route className="w-10 h-10" />
        </div>
        <div className="absolute bottom-20 right-12 text-orange-400 animate-bounce">
          <Clock className="w-7 h-7" />
        </div>
        <div className="absolute top-1/2 left-8 text-purple-400 animate-pulse">
          <Zap className="w-5 h-5" />
        </div>
        <div className="absolute top-1/3 right-8 text-pink-400 animate-bounce">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div className="absolute top-1/4 left-1/4 text-blue-400 animate-pulse">
          <Bus className="w-7 h-7" />
        </div>
        <div className="absolute bottom-1/3 right-1/4 text-emerald-400 animate-bounce">
          <Bike className="w-6 h-6" />
        </div>
      </div>

      {/* Header */}
      <div className={`bg-gradient-to-r ${theme.primary} text-white py-6 relative z-10 border-b border-white/10`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme.icon}
              <h1 className="text-xl">Smart Traffic Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-white hover:bg-white/20">
                <Bell className="w-4 h-4 mr-2" />
                3
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/20">
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                onClick={onLogout}
                className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-lg">
                Welcome back, {persona.name}!
              </p>
              <p className="text-white/80 text-sm">
                {persona.archetype} • Today is a great day to optimize your commute
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/80">Next departure</p>
              <p className="text-lg">{metrics.nextBus}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Welcome message for new users */}
        {savedRoutes.length === 0 && !isDemoUser && (
          <Card className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border-cyan-500/30 text-white mb-8">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/30 rounded-lg">
                  <Navigation className="w-6 h-6 text-cyan-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Welcome to Your Dashboard!</h3>
                  <p className="text-white/80 text-sm mb-3">
                    Get started by planning your first route below. Your dashboard will automatically
                    track your trips, calculate savings, and optimize your commute efficiency.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-cyan-300">
                    <Zap className="w-4 h-4" />
                    <span>Plan a route to see your personalized metrics</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">Today's Trips</p>
                  <p className={`text-2xl font-bold ${metrics.todayTrips === 0 && !isDemoUser ? 'text-white/40' : ''}`}>
                    {metrics.todayTrips}
                  </p>
                  {metrics.todayTrips === 0 && !isDemoUser && (
                    <p className="text-xs text-white/50 mt-1">Start planning!</p>
                  )}
                </div>
                <Car className={`w-8 h-8 ${metrics.todayTrips === 0 && !isDemoUser ? 'text-blue-400/40' : 'text-blue-400'}`} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">Time Spent</p>
                  <p className={`text-2xl font-bold ${metrics.timeSpent === "0m" && !isDemoUser ? 'text-white/40' : ''}`}>
                    {metrics.timeSpent}
                  </p>
                  {metrics.timeSpent === "0m" && !isDemoUser && (
                    <p className="text-xs text-white/50 mt-1">No trips yet</p>
                  )}
                </div>
                <Clock className={`w-8 h-8 ${metrics.timeSpent === "0m" && !isDemoUser ? 'text-green-400/40' : 'text-green-400'}`} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">Money Saved</p>
                  <p className={`text-2xl font-bold ${metrics.moneySaved === "$0.00" && !isDemoUser ? 'text-white/40' : ''}`}>
                    {metrics.moneySaved}
                  </p>
                  {metrics.moneySaved === "$0.00" && !isDemoUser && (
                    <p className="text-xs text-white/50 mt-1">Track savings</p>
                  )}
                </div>
                <DollarSign className={`w-8 h-8 ${metrics.moneySaved === "$0.00" && !isDemoUser ? 'text-yellow-400/40' : 'text-yellow-400'}`} />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">Safety Score</p>
                  <p className={`text-2xl font-bold ${metrics.safetyScore === 0 && !isDemoUser ? 'text-white/40' : ''}`}>
                    {metrics.safetyScore}%
                  </p>
                  {metrics.safetyScore === 0 && !isDemoUser && (
                    <p className="text-xs text-white/50 mt-1">Build history</p>
                  )}
                </div>
                <Shield className={`w-8 h-8 ${metrics.safetyScore === 0 && !isDemoUser ? 'text-purple-400/40' : 'text-purple-400'}`} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Route Efficiency */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                Route Efficiency
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {savedRoutes.length === 0 && !isDemoUser ? (
                <div className="text-center py-8 text-white/60">
                  <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No efficiency data yet</p>
                  <p className="text-xs mt-1">Complete trips to track your efficiency</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current Efficiency</span>
                      <span>{metrics.efficiency}%</span>
                    </div>
                    <Progress value={metrics.efficiency} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Weekly Goal</span>
                      <span>{metrics.weeklyGoal}%</span>
                    </div>
                    <Progress value={metrics.efficiency > 0 ? (metrics.efficiency / metrics.weeklyGoal) * 100 : 0} className="h-2" />
                  </div>
                  {savedRoutes.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <TrendingUp className="w-4 h-4" />
                      <span>{isDemoUser ? "+8%" : `${savedRoutes.length} trip${savedRoutes.length > 1 ? 's' : ''} completed`}</span>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Transportation Modes */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Route className="w-5 h-5 text-orange-400" />
                Transport Usage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {savedRoutes.length === 0 ? (
                <div className="text-center py-8 text-white/60">
                  <Route className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No trips recorded yet</p>
                  <p className="text-xs mt-1">Start planning routes to see your transport breakdown</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {(() => {
                    const totalTrips = savedRoutes.length;
                    const busPercentage = isDemoUser
                      ? metrics.transportBreakdown.bus
                      : Math.round((metrics.transportBreakdown.bus / totalTrips) * 100);
                    const carPercentage = isDemoUser
                      ? metrics.transportBreakdown.car
                      : Math.round((metrics.transportBreakdown.car / totalTrips) * 100);
                    const bikePercentage = isDemoUser
                      ? metrics.transportBreakdown.bike
                      : Math.round((metrics.transportBreakdown.bike / totalTrips) * 100);
                    const mixedPercentage = isDemoUser
                      ? metrics.transportBreakdown.mixed
                      : Math.round((metrics.transportBreakdown.mixed / totalTrips) * 100);

                    return (
                      <>
                        {(busPercentage > 0 || isDemoUser) && (
                          <>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Bus className="w-4 h-4 text-blue-400" />
                                <span className="text-sm">Public Transit</span>
                              </div>
                              <span className="text-sm">{busPercentage}%</span>
                            </div>
                            <Progress value={busPercentage} className="h-2" />
                          </>
                        )}

                        {(carPercentage > 0 || isDemoUser) && (
                          <>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Car className="w-4 h-4 text-green-400" />
                                <span className="text-sm">Car/Ride Share</span>
                              </div>
                              <span className="text-sm">{carPercentage}%</span>
                            </div>
                            <Progress value={carPercentage} className="h-2" />
                          </>
                        )}

                        {(bikePercentage > 0 || isDemoUser) && (
                          <>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Bike className="w-4 h-4 text-purple-400" />
                                <span className="text-sm">Walking/Biking</span>
                              </div>
                              <span className="text-sm">{bikePercentage}%</span>
                            </div>
                            <Progress value={bikePercentage} className="h-2" />
                          </>
                        )}

                        {mixedPercentage > 0 && !isDemoUser && (
                          <>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Route className="w-4 h-4 text-orange-400" />
                                <span className="text-sm">Multi-Modal</span>
                              </div>
                              <span className="text-sm">{mixedPercentage}%</span>
                            </div>
                            <Progress value={mixedPercentage} className="h-2" />
                          </>
                        )}
                      </>
                    );
                  })()}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Clock className="w-5 h-5 text-pink-400" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {savedRoutes.length === 0 ? (
                <div className="text-center py-8 text-white/60">
                  <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No recent activity</p>
                  <p className="text-xs mt-1">Your trips will appear here</p>
                </div>
              ) : isDemoUser ? (
                <>
                  <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                    <Bus className="w-4 h-4 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-sm">Campus to Downtown</p>
                      <p className="text-xs text-white/60">15 mins ago</p>
                    </div>
                    <Star className="w-4 h-4 text-yellow-400" />
                  </div>

                  <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                    <Car className="w-4 h-4 text-green-400" />
                    <div className="flex-1">
                      <p className="text-sm">Library to Apartment</p>
                      <p className="text-xs text-white/60">2 hours ago</p>
                    </div>
                    <Zap className="w-4 h-4 text-yellow-400" />
                  </div>

                  <div className="flex items-center gap-3 p-2 rounded bg-white/5">
                    <Bike className="w-4 h-4 text-purple-400" />
                    <div className="flex-1">
                      <p className="text-sm">Morning Coffee Run</p>
                      <p className="text-xs text-white/60">8 hours ago</p>
                    </div>
                    <Timer className="w-4 h-4 text-cyan-400" />
                  </div>
                </>
              ) : (
                savedRoutes.slice(-3).reverse().map((route, index) => {
                  const getModeIcon = (mode: string) => {
                    switch (mode) {
                      case "car": return <Car className="w-4 h-4 text-green-400" />;
                      case "bus": return <Bus className="w-4 h-4 text-blue-400" />;
                      case "bike": return <Bike className="w-4 h-4 text-purple-400" />;
                      default: return <Route className="w-4 h-4 text-orange-400" />;
                    }
                  };

                  const getTimeAgo = (timestamp: number) => {
                    const seconds = Math.floor((Date.now() - timestamp) / 1000);
                    if (seconds < 60) return "Just now";
                    if (seconds < 3600) return `${Math.floor(seconds / 60)} mins ago`;
                    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
                    return `${Math.floor(seconds / 86400)} days ago`;
                  };

                  const getTrafficIcon = (traffic: string) => {
                    if (traffic === "light") return <Star className="w-4 h-4 text-yellow-400" />;
                    if (traffic === "moderate") return <Zap className="w-4 h-4 text-orange-400" />;
                    return <AlertTriangle className="w-4 h-4 text-red-400" />;
                  };

                  return (
                    <div key={route.id} className="flex items-center gap-3 p-2 rounded bg-white/5">
                      {getModeIcon(route.selectedRoute.mode)}
                      <div className="flex-1">
                        <p className="text-sm">{route.source} to {route.destination}</p>
                        <p className="text-xs text-white/60">{getTimeAgo(route.timestamp)}</p>
                      </div>
                      {getTrafficIcon(route.selectedRoute.traffic)}
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        {/* Route Planning Section */}
        <div className="mb-8">
          <RoutePlanner
            onRouteSave={onRouteSave}
            savedRoutes={savedRoutes}
            personaName={persona.name}
          />
        </div>

        {/* Persona Profile and Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Persona Card */}
          <div className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <PersonaCard {...persona} />
              </CardContent>
            </Card>
          </div>

          {/* Insights and Recommendations */}
          <div className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Smart Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {persona.recommendedFeatures?.slice(0, 3).map((feature: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded bg-white/5">
                    <Zap className="w-4 h-4 text-yellow-400 mt-0.5" />
                    <div>
                      <p className="text-sm">{feature}</p>
                    </div>
                  </div>
                )) || (
                    <>
                      <div className="flex items-start gap-3 p-3 rounded bg-white/5">
                        <Zap className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <p className="text-sm">Real-time traffic updates and alerts</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded bg-white/5">
                        <Zap className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <p className="text-sm">Route optimization based on your schedule</p>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded bg-white/5">
                        <Zap className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <p className="text-sm">Integration with campus systems</p>
                      </div>
                    </>
                  )}
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Priority Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded bg-orange-500/20 border border-orange-500/30">
                  <AlertTriangle className="w-4 h-4 text-orange-400" />
                  <p className="text-sm">Route 15 has 10min delay</p>
                </div>
                <div className="flex items-center gap-3 p-2 rounded bg-green-500/20 border border-green-500/30">
                  <Shield className="w-4 h-4 text-green-400" />
                  <p className="text-sm">New bike lane available on Main St</p>
                </div>
                <div className="flex items-center gap-3 p-2 rounded bg-blue-500/20 border border-blue-500/30">
                  <Smartphone className="w-4 h-4 text-blue-400" />
                  <p className="text-sm">Update app for new features</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}