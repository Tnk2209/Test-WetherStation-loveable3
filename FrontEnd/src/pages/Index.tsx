import { Sidebar } from "@/components/dashboard/Sidebar";
import { TemperatureCard } from "@/components/dashboard/TemperatureCard";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { StatWidget } from "@/components/dashboard/StatWidget";
import { ForecastCard } from "@/components/dashboard/ForecastCard";
import { Wind, Gauge, CloudFog } from "lucide-react";

// Mock data for charts
const humidityData = [
  { time: "00:00", value: 65 },
  { time: "04:00", value: 72 },
  { time: "08:00", value: 68 },
  { time: "16:00", value: 48 },
  { time: "20:00", value: 58 },
  { time: "ขณะนี้", value: 62 },
];

const pressureData = [
  { time: "00:00", value: 1013 },
  { time: "04:00", value: 1015 },
  { time: "08:00", value: 1018 },
  { time: "12:00", value: 1020 },
  { time: "16:00", value: 1019 },
  { time: "20:00", value: 1016 },
  { time: "ขณะนี้", value: 1018 },
];

const forecastData = [
  { day: "วันนี้", icon: "partly-cloudy" as const, high: 24, low: 18 },
  { day: "อังคาร", icon: "sunny" as const, high: 26, low: 19 },
  { day: "พุธ", icon: "sunny" as const, high: 28, low: 20 },
  { day: "พฤหัส", icon: "cloudy" as const, high: 23, low: 17 },
  { day: "ศุกร์", icon: "rainy" as const, high: 20, low: 15 },
  { day: "เสาร์", icon: "partly-cloudy" as const, high: 22, low: 16 },
  { day: "อาทิตย์", icon: "sunny" as const, high: 25, low: 18 },
];

const Index = () => {
  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />

      <main className="flex-1 p-4 md:p-8 overflow-auto mb-16 md:mb-0">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-display text-foreground">
            แดชบอร์ดสถานีตรวจวัดอากาศ
          </h1>
          <p className="text-muted-foreground mt-1">
            การตรวจสอบเซ็นเซอร์ IoT แบบเรียลไทม์
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Temperature Card - Large */}
          <div className="col-span-12 lg:col-span-7">
            <TemperatureCard
              temperature={24}
              feelsLike={26}
              high={28}
              low={18}
              humidity={62}
              windSpeed={12}
              condition="partly-cloudy"
              location="กรุงเทพมหานคร"
              lastUpdated="2 นาทีที่แล้ว"
            />
          </div>

          {/* 7-Day Forecast */}
          <div className="col-span-12 lg:col-span-5">
            <ForecastCard forecast={forecastData} />
          </div>

          {/* Humidity Chart */}
          <div className="col-span-12 md:col-span-6">
            <TrendChart
              title="ความชื้นสัมพัทธ์"
              value="62"
              unit="%"
              data={humidityData}
              color="sky"
              trend="down"
              trendValue="3%"
            />
          </div>

          {/* Pressure Chart */}
          <div className="col-span-12 md:col-span-6">
            <TrendChart
              title="ความกดอากาศ"
              value="1018"
              unit="hPa"
              data={pressureData}
              color="orange"
              trend="up"
              trendValue="2 hPa"
            />
          </div>

          {/* Stat Widgets */}
          <div className="col-span-12 md:col-span-4">
            <StatWidget
              title="คุณภาพอากาศ PM2.5"
              value="23"
              unit="μg/m³"
              icon={CloudFog}
              status="good"
              statusLabel="ดี"
              description="คุณภาพอากาศน่าพอใจ"
            />
          </div>

          <div className="col-span-12 md:col-span-4">
            <StatWidget
              title="ความเร็วลม"
              value="12"
              unit="กม./ชม."
              icon={Wind}
              status="good"
              statusLabel="สงบ"
              description="ลมพัดเบาจากทิศตะวันตกเฉียงเหนือ"
            />
          </div>

          <div className="col-span-12 md:col-span-4">
            <StatWidget
              title="ดัชนี UV"
              value="6"
              unit=""
              icon={Gauge}
              status="moderate"
              statusLabel="ปานกลาง"
              description="ควรทาครีมกันแดดเมื่ออยู่กลางแจ้ง"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
