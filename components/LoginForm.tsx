import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { ImageWithFallback } from "./Fallback/ImageWithFallback";
import {
  Car,
  LogIn,
  User,
  Navigation,
  MapPin,
  Clock,
  Route,
  Zap,
  Shield,
  TrendingUp
} from "lucide-react";

interface LoginFormProps {
  onLogin: (username: string) => void;
  onSwitchToSignup: () => void;
  customUsers?: Array<{ username: string; name: string; id: string; password: string }>;
}

const demoUsers = [
  { username: "mayapatel", name: "Maya Patel", id: "maya", password: "ma123" },
  { username: "khaleeyogi", name: "Khaleel Yogi", id: "khaleel", password: "kh123" },
  { username: "mathewpatil", name: "Mathew Patil", id: "mathew", password: "ma123" }
];

export function LoginForm({ onLogin, onSwitchToSignup, customUsers = [] }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const allUsers = [...demoUsers, ...customUsers];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const user = allUsers.find(u => u.username === username);

    if (user && password === user.password) {
      onLogin(user.id);
    } else {
      setError("Invalid username or password.");
    }
  };

  const handleDemoLogin = (userId: string) => {
    onLogin(userId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-3 h-full">
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1617628137212-43f5d26d2bf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwbGlnaHRzJTIwY2l0eXxlbnwxfHx8fDE3NTg2MDY2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Traffic lights"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1563612362-2964286813ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXN5JTIwcm9hZCUyMGludGVyc2VjdGlvbnxlbnwxfHx8fDE3NTg2MDY2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Busy intersection"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1741528803987-617d582b0329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwc3R1ZGVudHMlMjB3YWxraW5nfGVufDF8fHx8MTc1ODYwMjYwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="College campus"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Floating Elements */}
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
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero Content */}
          <div className="text-white space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Car className="w-12 h-12 text-yellow-400" />
                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Smart Traffic Management
                </h1>
              </div>
              <p className="text-xl text-gray-200 leading-relaxed">
                Revolutionizing how college students navigate traffic and transportation systems
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-6 h-6 text-green-400" />
                  <h3 className="font-semibold text-green-300">Safe Routes</h3>
                </div>
                <p className="text-sm text-gray-300">Get the safest paths for your daily commute</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-blue-400" />
                  <h3 className="font-semibold text-blue-300">Real-Time Updates</h3>
                </div>
                <p className="text-sm text-gray-300">Live traffic and transit information</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                  <h3 className="font-semibold text-purple-300">Smart Analytics</h3>
                </div>
                <p className="text-sm text-gray-300">Optimize your travel patterns</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-6 h-6 text-yellow-400" />
                  <h3 className="font-semibold text-yellow-300">Quick Access</h3>
                </div>
                <p className="text-sm text-gray-300">Instant route recommendations</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto space-y-6">
            <div className="text-center text-white space-y-3">
              <div className="bg-gradient-to-r from-cyan-400 to-purple-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogIn className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Welcome Back!</h2>
              <p className="text-gray-300">
                Login to access your personalized traffic insights
              </p>
            </div>

            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-center text-gray-800">
                  Student Portal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-gray-700">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="bg-white/90 border-gray-200 focus:border-purple-400"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-white/90 border-gray-200 focus:border-purple-400"
                      required
                    />
                  </div>

                  {error && (
                    <Alert variant="destructive" className="bg-red-50 border-red-200">
                      <AlertDescription className="text-red-700">{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 text-base"
                  >
                    <LogIn className="w-5 h-5 mr-2" />
                    Login to Dashboard
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-3 text-gray-500 font-medium">
                      Quick Access
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {demoUsers.map((user, index) => (
                    <Button
                      key={user.id}
                      variant="outline"
                      className={`w-full justify-start border-2 hover:scale-105 transition-all duration-200 ${index === 0 ? 'border-green-300 hover:border-green-400 hover:bg-green-50' :
                        index === 1 ? 'border-blue-300 hover:border-blue-400 hover:bg-blue-50' :
                          'border-orange-300 hover:border-orange-400 hover:bg-orange-50'
                        }`}
                      onClick={() => handleDemoLogin(user.id)}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${index === 0 ? 'bg-green-100' :
                        index === 1 ? 'bg-blue-100' :
                          'bg-orange-100'
                        }`}>
                        <User className={`w-4 h-4 ${index === 0 ? 'text-green-600' :
                          index === 1 ? 'text-blue-600' :
                            'text-orange-600'
                          }`} />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-800">{user.name}</div>
                        <div className="text-xs text-gray-500">
                          {index === 0 ? 'Campus Navigator' :
                            index === 1 ? 'Tech Commuter' :
                              'Budget Explorer'}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>

                <div className="relative mt-6">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-3 text-gray-500 font-medium">
                      New User?
                    </span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-2 border-green-300 hover:bg-green-50 hover:border-green-400 mt-3"
                  onClick={onSwitchToSignup}
                >
                  <User className="w-4 h-4 mr-2" />
                  Create New Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}