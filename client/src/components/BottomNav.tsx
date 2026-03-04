import { useLocation } from "wouter";
import { Home, History, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
  const [location, setLocation] = useLocation();

  // Don't show on login or detail screens if we want a pure bottom nav
  const hidePaths = ["/", "/login", "/delivery/", "/load-sheet/"];
  const shouldHide = hidePaths.some(path => location === path || location.startsWith(path) && path !== "/");
  
  if (location === "/" || location === "/login") return null;

  const tabs = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "History", path: "/history", icon: History },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-background border-t border-border px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-safe sm:rounded-b-2xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = location === tab.path || location.startsWith(`${tab.path}/`);
        
        return (
          <button
            key={tab.name}
            onClick={() => setLocation(tab.path)}
            className="flex flex-col items-center justify-center gap-1 w-16 transition-all active:scale-95"
            data-testid={`nav-${tab.name.toLowerCase()}`}
          >
            <div className={cn(
              "p-2 rounded-xl transition-colors",
              isActive ? "bg-primary/10 text-primary" : "text-muted-foreground"
            )}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={cn(
              "text-[10px] font-medium transition-colors",
              isActive ? "text-primary" : "text-muted-foreground"
            )}>
              {tab.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
