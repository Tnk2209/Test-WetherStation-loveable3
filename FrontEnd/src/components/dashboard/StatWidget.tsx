import { LucideIcon } from "lucide-react";

interface StatWidgetProps {
  title: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  status: "good" | "moderate" | "poor";
  statusLabel: string;
  description?: string;
}

export const StatWidget = ({
  title,
  value,
  unit,
  icon: Icon,
  status,
  statusLabel,
  description,
}: StatWidgetProps) => {
  const statusConfig = {
    good: {
      bg: "bg-success-light",
      text: "text-success",
      dot: "bg-success",
    },
    moderate: {
      bg: "bg-warning-light",
      text: "text-warning",
      dot: "bg-warning",
    },
    poor: {
      bg: "bg-destructive/10",
      text: "text-destructive",
      dot: "bg-destructive",
    },
  };

  const config = statusConfig[status];

  return (
    <div className="weather-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
          <Icon className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.bg}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
          <span className={`text-xs font-medium ${config.text}`}>{statusLabel}</span>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold font-display text-foreground">{value}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-2">{description}</p>
        )}
      </div>
    </div>
  );
};
