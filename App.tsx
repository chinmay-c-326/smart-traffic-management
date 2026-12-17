import { useState } from "react";
import { PersonaCard } from "./components/PersonaCard";
import { LoginForm } from "./components/LoginForm";
import { SignupForm, NewUserData } from "./components/SignupForm";
import { PersonaView } from "./components/PersonaView";
import { Badge } from "./components/ui/badge";
import { Car, Users, BookOpen } from "lucide-react";

const defaultPersonas = {
  maya: {
    name: "Maya Patel",
    age: 20,
    year: "Sophomore",
    major: "Business Administration",
    imageUrl: "https://images.unsplash.com/photo-1570937943653-7de35201f04b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMGNhbXB1cyUyMHN0dWR5aW5nfGVufDF8fHx8MTc1ODYwNTg3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    archetype: "The Campus Navigator",
    location: "On-campus dorms",
    transportMode: "Walking + Public Transit",
    bio: "Maya lives on campus but frequently travels to downtown for internships, shopping, and social activities. Relies heavily on public transportation and ride-sharing.",
    needs: [
      "Real-time public transit schedules and delays",
      "Integration with ride-sharing apps for cost comparison",
      "Safe walking routes during evening hours",
      "Campus shuttle tracking and notifications"
    ],
    painPoints: [
      "Missing buses due to unreliable schedule information",
      "Safety concerns walking alone at night",
      "Expensive ride-sharing costs for last-minute trips",
      "Limited weekend public transportation options"
    ],
    goals: [
      "Never miss public transportation again",
      "Find the most cost-effective travel options",
      "Feel safe traveling around campus and city",
      "Plan multi-modal trips efficiently"
    ],
    techComfort: "Medium-High",
    peakUsage: ["8:00 AM", "2:00 PM", "6:00 PM", "11:00 PM"],
    recommendedFeatures: [
      "Real-time bus tracking with notifications",
      "Safety-focused route recommendations",
      "Cost comparison for different transport modes",
      "Campus shuttle integration"
    ],
    prioritySolutions: [
      "Reliable public transit information",
      "Safety alerts for walking routes",
      "Budget-friendly transportation options",
      "Multi-modal journey planning"
    ]
  },
  khaleel: {
    name: "Khaleel Yogi",
    age: 21,
    year: "Junior",
    major: "Computer Science",
    imageUrl: "https://images.unsplash.com/photo-1698356253803-838dceb68946?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGV8ZW58MXx8fHwxNzU4NjA2MDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    archetype: "The Tech Commuter",
    location: "Off-campus (12 miles)",
    transportMode: "Personal Car + Bike",
    bio: "Khaleel is a tech-savvy student who drives to campus daily but also bikes for short trips. He's interested in optimizing his commute using technology and data analytics.",
    needs: [
      "Advanced route optimization algorithms",
      "Integration with fitness tracking for bike rides",
      "Real-time parking availability with predictions",
      "API access for building custom solutions"
    ],
    painPoints: [
      "Inefficient route suggestions from current apps",
      "Lack of integration between different transport modes",
      "Limited data access for personal optimization",
      "Inconsistent parking predictions"
    ],
    goals: [
      "Build his own traffic optimization tools",
      "Reduce total commute time through data analysis",
      "Integrate health goals with transportation choices",
      "Share insights with the developer community"
    ],
    techComfort: "Very High",
    peakUsage: ["7:45 AM", "11:30 AM", "3:00 PM", "8:30 PM"],
    recommendedFeatures: [
      "Developer API access for custom integrations",
      "Advanced analytics dashboard",
      "Machine learning route predictions",
      "Multi-modal optimization algorithms"
    ],
    prioritySolutions: [
      "Open data platform for traffic information",
      "Customizable notification system",
      "Integration with fitness and health apps",
      "Community-driven traffic insights"
    ]
  },
  mathew: {
    name: "Mathew Patil",
    age: 19,
    year: "Freshman",
    major: "Mechanical Engineering",
    imageUrl: "https://images.unsplash.com/photo-1627776880991-808c5996527b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudCUyMG1hbGUlMjBlbmdpbmVlcmluZ3xlbnwxfHx8fDE3NTg2MDYwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    archetype: "The Budget-Conscious Explorer",
    location: "Shared apartment (8 miles)",
    transportMode: "Bus + Bike + Carpooling",
    bio: "Mathew is a cost-conscious freshman who relies on budget-friendly transportation options. He's always looking for ways to save money while still getting around efficiently.",
    needs: [
      "Cost-effective route planning with price comparisons",
      "Carpooling coordination with other students",
      "Budget tracking for transportation expenses",
      "Student discount integration for public transit"
    ],
    painPoints: [
      "High transportation costs eating into his budget",
      "Difficulty coordinating rides with classmates",
      "Unreliable information about cheapest options",
      "Time spent managing multiple transport apps"
    ],
    goals: [
      "Keep monthly transport costs under $50",
      "Build a reliable network for carpooling",
      "Find the best student discounts and deals",
      "Balance cost savings with time efficiency"
    ],
    techComfort: "Medium",
    peakUsage: ["8:30 AM", "12:30 PM", "5:00 PM", "9:30 PM"],
    recommendedFeatures: [
      "Budget tracking and expense monitoring",
      "Student carpooling network",
      "Discount and deal aggregation",
      "Cost-optimized route planning"
    ],
    prioritySolutions: [
      "Integrated payment and budgeting tools",
      "Social features for ride coordination",
      "Student-specific pricing information",
      "Flexible scheduling for shared rides"
    ]
  }
};

interface SavedRoute {
  id: string;
  source: string;
  destination: string;
  selectedRoute: any;
  timestamp: number;
}

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [showSignup, setShowSignup] = useState(false);
  const [personas, setPersonas] = useState(defaultPersonas);
  const [customUsers, setCustomUsers] = useState<Array<{ username: string; name: string; id: string; password: string }>>([]);
  const [userRoutes, setUserRoutes] = useState<Record<string, SavedRoute[]>>({
    maya: [],
    khaleel: [],
    mathew: [],
  });

  const handleLogin = (userId: string) => {
    setLoggedInUser(userId);
    setShowSignup(false);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
  };

  const handleSignup = (userData: NewUserData) => {
    // Create new persona
    const newPersona = {
      name: userData.name,
      age: 20,
      year: userData.year,
      major: userData.major,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTg2MDc1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      archetype: userData.archetype,
      location: "Off-campus",
      transportMode: "Mixed Transport",
      bio: `${userData.name} is a ${userData.year} majoring in ${userData.major}. As ${userData.archetype}, they're exploring efficient ways to navigate campus and city traffic.`,
      needs: [
        "Efficient route planning for daily commute",
        "Real-time traffic updates",
        "Cost-effective transportation options",
        "Safety-focused navigation"
      ],
      painPoints: [
        "Navigating unfamiliar routes",
        "Managing transportation costs",
        "Time management for classes",
        "Finding parking or transit stops"
      ],
      goals: [
        "Optimize daily commute time",
        "Reduce transportation expenses",
        "Improve campus navigation",
        "Build confidence with local routes"
      ],
      techComfort: "High",
      peakUsage: ["8:00 AM", "12:00 PM", "5:00 PM", "9:00 PM"],
      recommendedFeatures: [
        "Personalized route recommendations",
        "Budget tracking for transportation",
        "Multi-modal journey planning",
        "Campus integration features"
      ],
      prioritySolutions: [
        "Smart route optimization",
        "Real-time alerts and notifications",
        "Student-friendly pricing information",
        "Safety and security features"
      ]
    };

    // Add to personas
    setPersonas(prev => ({
      ...prev,
      [userData.id]: newPersona
    }));

    // Add to custom users for login
    setCustomUsers(prev => [...prev, {
      username: userData.username,
      name: userData.name,
      id: userData.id,
      password: userData.password
    }]);

    // Initialize route storage
    setUserRoutes(prev => ({
      ...prev,
      [userData.id]: []
    }));

    // Auto login after signup
    handleLogin(userData.id);
  };

  const handleRouteSave = (route: SavedRoute) => {
    if (loggedInUser) {
      setUserRoutes(prev => ({
        ...prev,
        [loggedInUser]: [...(prev[loggedInUser] || []), route],
      }));
    }
  };

  // Show signup or login form if not logged in
  if (!loggedInUser) {
    if (showSignup) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-10 text-yellow-400 animate-pulse">
              <Car className="w-8 h-8" />
            </div>
            <div className="absolute top-32 right-16 text-green-400 animate-bounce">
              <Users className="w-6 h-6" />
            </div>
            <div className="absolute bottom-40 left-20 text-cyan-400 animate-pulse">
              <BookOpen className="w-10 h-10" />
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
            <SignupForm 
              onSignup={handleSignup}
              onSwitchToLogin={() => setShowSignup(false)}
            />
          </div>
        </div>
      );
    }
    return (
      <LoginForm 
        onLogin={handleLogin}
        onSwitchToSignup={() => setShowSignup(true)}
        customUsers={customUsers}
      />
    );
  }

  // Show individual persona view if logged in
  const currentPersona = personas[loggedInUser as keyof typeof personas];
  if (currentPersona) {
    return (
      <PersonaView 
        persona={currentPersona} 
        onLogout={handleLogout}
        savedRoutes={userRoutes[loggedInUser] || []}
        onRouteSave={handleRouteSave}
      />
    );
  }

  // Fallback to all personas view
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Car className="w-8 h-8" />
              <h1 className="text-3xl">Smart Traffic Management</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Understanding College Student Needs Through User Personas
            </p>
            <div className="flex items-center justify-center gap-6 mt-6">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Users className="w-4 h-4 mr-2" />
                3 User Archetypes
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <BookOpen className="w-4 h-4 mr-2" />
                Research-Based Personas
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl mb-4">Student User Personas</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These personas represent the diverse needs and challenges faced by college students 
            when navigating traffic and transportation systems. Understanding these archetypes 
            helps us design more effective traffic management solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {Object.values(personas).map((persona, index) => (
            <PersonaCard
              key={index}
              {...persona}
            />
          ))}
        </div>

        {/* Insights Section */}
        <div className="mt-16 bg-muted/50 rounded-lg p-8">
          <h3 className="text-xl mb-6 text-center">Key Insights for Traffic Management System</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="text-base">Multi-Modal Integration</h4>
              <p className="text-sm text-muted-foreground">
                Students use various transportation modes and need seamless integration between 
                driving, public transit, walking, and biking options.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-base">Real-Time Information</h4>
              <p className="text-sm text-muted-foreground">
                Predictive and real-time updates are crucial for students with tight schedules 
                and limited flexibility in their daily routines.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-base">Accessibility & Learning</h4>
              <p className="text-sm text-muted-foreground">
                International students and newcomers need educational features and clear, 
                visual guidance to build transportation confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}