import { WeatherIcon } from "./WeatherIcon";
import { ArrowUp, ArrowDown, Droplets, Wind } from "lucide-react";

interface TemperatureCardProps {
  temperature: number;
  feelsLike: number;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  condition: "sunny" | "cloudy" | "partly-cloudy";
  location: string;
  lastUpdated: string;
}

export const TemperatureCard = ({
  temperature,
  feelsLike,
  high,
  low,
  humidity,
  windSpeed,
  condition,
  location,
  lastUpdated,
}: TemperatureCardProps) => {
  return (
    <div className="weather-card p-8 h-full">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">สภาพอากาศปัจจุบัน</p>
            <h2 className="text-xl font-semibold font-display text-foreground">{location}</h2>
          </div>
          <span className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
            อัปเดตเมื่อ {lastUpdated}
          </span>
        </div>

        {/* Main Temperature Display */}
        <div className="flex items-center justify-between flex-1">
          <div className="flex flex-col">
            <div className="flex items-start">
              <span className="text-8xl font-bold font-display tracking-tight text-foreground">
                {temperature}
              </span>
              <span className="text-3xl font-medium text-muted-foreground mt-4">°C</span>
            </div>
            <p className="text-muted-foreground mt-2">
              ความรู้สึกจริง <span className="font-medium text-foreground">{feelsLike}°C</span>
            </p>
          </div>

          <WeatherIcon condition={condition} size="lg" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-destructive" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">สูงสุด</p>
              <p className="font-semibold text-foreground">{high}°</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <ArrowDown className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ต่ำสุด</p>
              <p className="font-semibold text-foreground">{low}°</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-light flex items-center justify-center">
              <Droplets className="w-4 h-4 text-sky" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ความชื้น</p>
              <p className="font-semibold text-foreground">{humidity}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Wind className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">ลม</p>
              <p className="font-semibold text-foreground">{windSpeed} กม./ชม.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
