import { Sun, Cloud, CloudSun } from "lucide-react";

interface WeatherIconProps {
  condition: "sunny" | "cloudy" | "partly-cloudy";
  size?: "sm" | "md" | "lg";
}

export const WeatherIcon = ({ condition, size = "lg" }: WeatherIconProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
  };

  const iconSize = {
    sm: 48,
    md: 80,
    lg: 128,
  };

  const renderIcon = () => {
    switch (condition) {
      case "sunny":
        return (
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300 to-orange opacity-30 blur-2xl animate-pulse-slow" />
            <Sun
              size={iconSize[size]}
              className="relative text-orange icon-glow animate-float"
              strokeWidth={1.5}
            />
          </div>
        );
      case "cloudy":
        return (
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 opacity-20 blur-2xl" />
            <Cloud
              size={iconSize[size]}
              className="relative text-slate-400 animate-float"
              strokeWidth={1.5}
            />
          </div>
        );
      case "partly-cloudy":
        return (
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-200 to-sky opacity-25 blur-2xl animate-pulse-slow" />
            <CloudSun
              size={iconSize[size]}
              className="relative text-orange icon-glow animate-float"
              strokeWidth={1.5}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center`}>
      {renderIcon()}
    </div>
  );
};
