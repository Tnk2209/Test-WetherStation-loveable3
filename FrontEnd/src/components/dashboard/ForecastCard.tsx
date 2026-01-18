import { Sun, Cloud, CloudSun, CloudRain } from "lucide-react";

interface ForecastDay {
  day: string;
  icon: "sunny" | "cloudy" | "partly-cloudy" | "rainy";
  high: number;
  low: number;
}

interface ForecastCardProps {
  forecast: ForecastDay[];
}

const iconMap = {
  sunny: Sun,
  cloudy: Cloud,
  "partly-cloudy": CloudSun,
  rainy: CloudRain,
};

const iconColors = {
  sunny: "text-orange",
  cloudy: "text-slate-400",
  "partly-cloudy": "text-orange",
  rainy: "text-sky",
};

export const ForecastCard = ({ forecast }: ForecastCardProps) => {
  return (
    <div className="weather-card p-6">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">พยากรณ์อากาศ 7 วัน</h3>

      <div className="space-y-3">
        {forecast.map((day, index) => {
          const IconComponent = iconMap[day.icon];
          return (
            <div
              key={index}
              className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
            >
              <span className="text-sm font-medium text-foreground w-16">{day.day}</span>
              <IconComponent className={`w-5 h-5 ${iconColors[day.icon]}`} />
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-foreground">{day.high}°</span>
                <span className="text-sm text-muted-foreground">{day.low}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
