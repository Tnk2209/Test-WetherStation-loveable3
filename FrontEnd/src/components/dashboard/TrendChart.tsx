import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

interface DataPoint {
  time: string;
  value: number;
}

interface TrendChartProps {
  title: string;
  value: string;
  unit: string;
  data: DataPoint[];
  color: "sky" | "orange";
  trend?: "up" | "down" | "stable";
  trendValue?: string;
}

export const TrendChart = ({
  title,
  value,
  unit,
  data,
  color,
  trend,
  trendValue,
}: TrendChartProps) => {
  const colorConfig = {
    sky: {
      stroke: "hsl(199, 89%, 48%)",
      fill: "url(#skyGradient)",
      bg: "bg-sky-light",
      text: "text-sky",
    },
    orange: {
      stroke: "hsl(24, 95%, 66%)",
      fill: "url(#orangeGradient)",
      bg: "bg-orange-light",
      text: "text-orange",
    },
  };

  const config = colorConfig[color];

  return (
    <div className="weather-card p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-display text-foreground">{value}</span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </div>
        </div>
        {trend && trendValue && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${config.bg}`}>
            <span className={`text-xs font-medium ${config.text}`}>
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
            </span>
          </div>
        )}
      </div>

      <div className="h-32 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(199, 89%, 48%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(24, 95%, 66%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(24, 95%, 66%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(220, 10%, 45%)" }}
              interval="preserveStartEnd"
            />
            <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
            <Tooltip
              contentStyle={{
                background: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(210, 15%, 90%)",
                borderRadius: "12px",
                boxShadow: "0 8px 24px -8px rgba(0,0,0,0.08)",
                fontSize: "12px",
              }}
              labelStyle={{ color: "hsl(220, 10%, 45%)" }}
            />
            <Area
              type="monotone"
              dataKey="value"
              name={title}
              stroke={config.stroke}
              strokeWidth={2.5}
              fill={config.fill}
              dot={false}
              activeDot={{
                r: 4,
                fill: config.stroke,
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
