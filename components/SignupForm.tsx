import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Progress } from "./ui/progress";
import {
  UserPlus,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Shield
} from "lucide-react";

interface SignupFormProps {
  onSignup: (userData: NewUserData) => void;
  onSwitchToLogin: () => void;
}

export interface NewUserData {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string;
  archetype: string;
  major: string;
  year: string;
}

export function SignupForm({ onSignup, onSwitchToLogin }: SignupFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    major: "",
    year: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Email validation
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isEmailValid = formData.email === "" || validateEmail(formData.email);

  // Password strength calculation
  const calculatePasswordStrength = (password: string): {
    score: number;
    label: string;
    color: string;
    requirements: {
      minLength: boolean;
      hasUpperCase: boolean;
      hasLowerCase: boolean;
      hasNumber: boolean;
      hasSpecial: boolean;
    };
  } => {
    const requirements = {
      minLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    const score = Object.values(requirements).filter(Boolean).length;

    let label = "Very Weak";
    let color = "bg-red-500";

    if (score >= 5) {
      label = "Very Strong";
      color = "bg-green-500";
    } else if (score >= 4) {
      label = "Strong";
      color = "bg-green-400";
    } else if (score >= 3) {
      label = "Medium";
      color = "bg-yellow-500";
    } else if (score >= 2) {
      label = "Weak";
      color = "bg-orange-500";
    }

    return { score: (score / 5) * 100, label, color, requirements };
  };

  const passwordStrength = formData.password ? calculatePasswordStrength(formData.password) : null;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!formData.name.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!formData.username.trim()) {
      setError("Please enter a username");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    if (!passwordStrength || passwordStrength.score < 60) {
      setError("Please choose a stronger password");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!formData.major.trim()) {
      setError("Please enter your major");
      return;
    }

    if (!formData.year.trim()) {
      setError("Please enter your year");
      return;
    }

    // Determine archetype based on inputs
    const archetypes = [
      "The Campus Navigator",
      "The Tech Commuter",
      "The Budget-Conscious Explorer",
      "The Weekend Adventurer",
      "The Early Bird"
    ];
    const randomArchetype = archetypes[Math.floor(Math.random() * archetypes.length)];

    const newUser: NewUserData = {
      id: formData.username.toLowerCase().replace(/\s+/g, ''),
      name: formData.name,
      email: formData.email,
      username: formData.username.toLowerCase(),
      password: formData.password,
      archetype: randomArchetype,
      major: formData.major,
      year: formData.year,
    };

    setSuccess(true);
    setTimeout(() => {
      onSignup(newUser);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="text-center text-white space-y-3">
        <div className="bg-gradient-to-r from-green-400 to-blue-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserPlus className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold">Create Your Account</h2>
        <p className="text-gray-300">
          Join the smart traffic management community
        </p>
      </div>

      <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
        <CardHeader className="pb-4">
          <CardTitle className="text-center text-gray-800">
            Student Registration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {success ? (
            <div className="text-center space-y-4 py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Account Created!</h3>
                <p className="text-sm text-gray-600">Redirecting to your dashboard...</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-700">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="pl-10 bg-white/90 border-gray-200 focus:border-blue-400"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 flex items-center gap-2">
                  Email Address
                  {formData.email && (
                    isEmailValid ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )
                  )}
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@university.edu"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`pl-10 bg-white/90 border-gray-200 ${formData.email && !isEmailValid ? 'border-red-300 focus:border-red-400' : 'focus:border-blue-400'
                      }`}
                    required
                  />
                </div>
                {formData.email && !isEmailValid && (
                  <p className="text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Please enter a valid email address
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={(e) => handleInputChange("username", e.target.value.toLowerCase())}
                    className="pl-10 bg-white/90 border-gray-200 focus:border-blue-400"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="pl-10 pr-10 bg-white/90 border-gray-200 focus:border-blue-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {formData.password && passwordStrength && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Password Strength:</span>
                      <span className={`font-medium ${passwordStrength.score >= 80 ? 'text-green-600' :
                          passwordStrength.score >= 60 ? 'text-yellow-600' :
                            'text-red-600'
                        }`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${passwordStrength.color}`}
                        style={{ width: `${passwordStrength.score}%` }}
                      ></div>
                    </div>

                    {/* Password Requirements */}
                    <div className="space-y-1 text-xs">
                      <div className={`flex items-center gap-1 ${passwordStrength.requirements.minLength ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.requirements.minLength ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>At least 8 characters</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.requirements.hasUpperCase ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.requirements.hasUpperCase ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>One uppercase letter</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.requirements.hasLowerCase ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.requirements.hasLowerCase ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>One lowercase letter</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.requirements.hasNumber ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.requirements.hasNumber ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>One number</span>
                      </div>
                      <div className={`flex items-center gap-1 ${passwordStrength.requirements.hasSpecial ? 'text-green-600' : 'text-gray-500'}`}>
                        {passwordStrength.requirements.hasSpecial ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>One special character</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                    className={`pl-10 pr-10 bg-white/90 border-gray-200 ${formData.confirmPassword && formData.password !== formData.confirmPassword
                        ? 'border-red-300 focus:border-red-400'
                        : 'focus:border-blue-400'
                      }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Passwords do not match
                  </p>
                )}
              </div>

              {/* Major */}
              <div className="space-y-2">
                <Label htmlFor="major" className="text-gray-700">Major</Label>
                <Input
                  id="major"
                  type="text"
                  placeholder="e.g., Computer Science"
                  value={formData.major}
                  onChange={(e) => handleInputChange("major", e.target.value)}
                  className="bg-white/90 border-gray-200 focus:border-blue-400"
                  required
                />
              </div>

              {/* Year */}
              <div className="space-y-2">
                <Label htmlFor="year" className="text-gray-700">Year</Label>
                <Input
                  id="year"
                  type="text"
                  placeholder="e.g., Sophomore"
                  value={formData.year}
                  onChange={(e) => handleInputChange("year", e.target.value)}
                  className="bg-white/90 border-gray-200 focus:border-blue-400"
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive" className="bg-red-50 border-red-200">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-3 text-base"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                Create Account
              </Button>
            </form>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-gray-500 font-medium">
                Already have an account?
              </span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full border-2 border-purple-300 hover:bg-purple-50"
            onClick={onSwitchToLogin}
          >
            Back to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
