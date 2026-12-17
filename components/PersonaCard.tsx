import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./Fallback/ImageWithFallback";
import {
  Clock,
  MapPin,
  Target,
  AlertTriangle,
  Users,
  GraduationCap,
  Car,
  Bus,
  Smartphone
} from "lucide-react";

interface PersonaCardProps {
  name: string;
  age: number;
  year: string;
  major: string;
  imageUrl: string;
  archetype: string;
  location: string;
  transportMode: string;
  bio: string;
  needs: string[];
  painPoints: string[];
  goals: string[];
  techComfort: string;
  peakUsage: string[];
}

export function PersonaCard({
  name,
  age,
  year,
  major,
  imageUrl,
  archetype,
  location,
  transportMode,
  bio,
  needs,
  painPoints,
  goals,
  techComfort,
  peakUsage
}: PersonaCardProps) {
  const getTransportIcon = () => {
    if (transportMode.toLowerCase().includes('car')) return <Car className="w-4 h-4" />;
    if (transportMode.toLowerCase().includes('bus')) return <Bus className="w-4 h-4" />;
    return <Smartphone className="w-4 h-4" />;
  };

  return (
    <Card className="w-full max-w-md mx-auto h-full">
      <CardHeader className="text-center pb-4">
        <div className="relative w-24 h-24 mx-auto mb-4">
          <ImageWithFallback
            src={imageUrl}
            alt={`${name} profile`}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl">{name}</h3>
          <Badge variant="secondary" className="text-sm">
            {archetype}
          </Badge>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <GraduationCap className="w-4 h-4" />
              <span>{year} • {major}</span>
            </div>
            <span>Age {age}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            {getTransportIcon()}
            <span>{transportMode}</span>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm">Primary Needs</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              {needs.map((need, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></span>
                  {need}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <span className="text-sm">Pain Points</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              {painPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-sm">Goals with Traffic System</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              {goals.map((goal, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></span>
                  {goal}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2 border-t border-border">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tech Comfort:</span>
              <Badge variant="outline" className="text-xs">
                {techComfort}
              </Badge>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-muted-foreground">Peak Usage Times:</span>
              <div className="flex flex-wrap gap-1">
                {peakUsage.map((time, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    <Clock className="w-3 h-3 mr-1" />
                    {time}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}