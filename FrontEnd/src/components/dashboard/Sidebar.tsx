import {
  LayoutDashboard,
  CloudSun,
  BarChart3,
  Bell,
  Settings,
  MapPin,
  Wifi,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/components/theme-provider";

interface NavItem {
  icon: typeof LayoutDashboard;
  label: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "แดชบอร์ด", active: true },
  { icon: CloudSun, label: "สภาพอากาศ" },
  { icon: BarChart3, label: "กราฟสถิติ" },
  { icon: MapPin, label: "สถานที่" },
  { icon: Bell, label: "แจ้งเตือน" },
  { icon: Settings, label: "ตั้งค่า" },
];

export const Sidebar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <aside className="fixed bottom-0 left-0 w-full h-16 md:relative md:w-20 md:h-auto bg-white/10 dark:bg-black/10 backdrop-blur-md border-t md:border-t-0 md:border-r border-white/20 dark:border-white/10 flex flex-row md:flex-col items-center justify-around md:justify-start py-2 md:py-6 gap-1 md:gap-2 z-50 shadow-lg md:shadow-none">
      {/* Logo */}
      <div className="hidden md:flex w-12 h-12 rounded-2xl gradient-sky items-center justify-center mb-6 shadow-glow">
        <CloudSun className="w-6 h-6 text-primary-foreground" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-row md:flex-col items-center gap-1 md:gap-2 w-full md:w-auto justify-evenly md:justify-start">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 group relative
              ${item.active
                ? "bg-primary text-primary-foreground shadow-glow"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
          >
            <item.icon className="w-5 h-5" />
            {/* Tooltip */}
            <span className="absolute left-16 px-3 py-1.5 bg-foreground text-background text-xs font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Theme Toggle */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-all duration-200 mb-2 md:mb-4"
      >
        <div className="relative w-5 h-5">
          <Sun className="absolute inset-0 w-full h-full transition-all scale-100 rotate-0 dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute inset-0 w-full h-full transition-all scale-0 rotate-90 dark:scale-100 dark:rotate-0" />
        </div>
        <span className="sr-only">Toggle theme</span>
      </button>

      {/* Status Indicator */}
      <div className="hidden md:block mt-auto">
        <div className="w-12 h-12 rounded-2xl bg-success-light flex items-center justify-center">
          <Wifi className="w-5 h-5 text-success" />
        </div>
        <p className="text-[10px] text-center text-muted-foreground mt-2">ออนไลน์</p>
      </div>
    </aside>
  );
};
