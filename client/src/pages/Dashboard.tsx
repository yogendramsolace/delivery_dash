import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Navigation, Clock, ChevronRight } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

// Mock Data
export const MOCK_DELIVERIES = [
  {
    id: "DEL-4921",
    customerName: "Sarah Jenkins",
    pickup: "Warehouse A, 120 Logistics Way",
    dropoff: "4590 Elm Street, Apt 4B",
    distance: "12.4 km",
    status: "In Progress",
    vehicleNumber: "XYZ-7890",
    route: "Via I-95 North"
  },
  {
    id: "DEL-4922",
    customerName: "Michael Chang",
    pickup: "Warehouse A, 120 Logistics Way",
    dropoff: "1020 Tech Park Blvd, Suite 100",
    distance: "8.2 km",
    status: "Pending",
    vehicleNumber: "XYZ-7890",
    route: "Via Downtown"
  },
  {
    id: "DEL-4923",
    customerName: "Amanda Rivera",
    pickup: "Depot B, 55 South Road",
    dropoff: "88 Riverside Drive",
    distance: "15.7 km",
    status: "Pending",
    vehicleNumber: "XYZ-7890",
    route: "Via Route 66"
  }
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [isOnline, setIsOnline] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress": return "bg-blue-100 text-blue-700 hover:bg-blue-100";
      case "Pending": return "bg-amber-100 text-amber-700 hover:bg-amber-100";
      case "Completed": return "bg-green-100 text-green-700 hover:bg-green-100";
      default: return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-6 animate-in fade-in duration-300">
      {/* Header / Profile Card */}
      <div className="bg-primary px-6 pt-6 pb-20 rounded-b-[2.5rem] shadow-lg text-white relative">
        <div className="flex justify-between items-center mb-8">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight">Driver Dashboard</h1>
            <div className="flex items-center gap-2 mt-1.5">
              <div className={cn(
                "w-2 h-2 rounded-full",
                isOnline ? "bg-green-400 animate-pulse" : "bg-slate-300"
              )}></div>
              <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
                {isOnline ? "Active" : "Offline"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Switch 
              checked={isOnline} 
              onCheckedChange={setIsOnline}
              className="data-[state=checked]:bg-green-500 scale-110"
            />
            <div className="relative ml-2">
              <Avatar className="w-12 h-12 border-2 border-white/30 shadow-sm">
                <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop" />
                <AvatarFallback className="bg-white/20 text-white">J</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
        
        <Card className="bg-white/15 border border-white/20 text-white shadow-xl backdrop-blur-xl rounded-2xl">
          <CardContent className="p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">Welcome back</p>
                <h2 className="text-2xl font-bold">John</h2>
              </div>
              <Badge variant="outline" className={cn(
                "border-white/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest",
                isOnline ? "bg-green-500/20 text-green-300" : "bg-white/10 text-white/60"
              )}>
                {isOnline ? "Online" : "Offline"}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-6 mt-6">
              <div className="space-y-1">
                <p className="text-white/50 text-[10px] font-bold uppercase tracking-tight">Vehicle</p>
                <p className="font-semibold text-sm">Ford Transit</p>
                <p className="text-[10px] text-white/70 bg-white/10 inline-block px-1.5 py-0.5 rounded">XYZ-7890</p>
              </div>
              <div className="space-y-1">
                <p className="text-white/50 text-[10px] font-bold uppercase tracking-tight">Contact</p>
                <p className="font-semibold text-sm">+1 234 567 8900</p>
                <p className="text-[10px] text-white/70">Verified Driver</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 px-4 mt-8">
        {!isOnline ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[300px] animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
            </div>
            <h3 className="text-slate-900 font-bold text-lg mb-2">You're Offline</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[200px]">Toggle the switch above to go online and start your shift.</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[300px] animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full animate-ping opacity-20"></div>
              <div className="w-3 h-3 bg-primary rounded-full absolute"></div>
            </div>
            <h3 className="text-slate-900 font-bold text-lg mb-2">Finding Deliveries</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[200px]">We're looking for new delivery assignments near you.</p>
          </div>
        )}
      </div>
    </div>
  );
}
          {MOCK_DELIVERIES.map((delivery) => (
            <Card 
              key={delivery.id} 
              className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
              onClick={() => setLocation(`/delivery/${delivery.id}`)}
              data-testid={`card-delivery-${delivery.id}`}
            >
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800">{delivery.id}</span>
                  <Badge className={getStatusColor(delivery.status)} variant="secondary">
                    {delivery.status}
                  </Badge>
                </div>
                <div className="flex items-center text-muted-foreground text-sm font-medium">
                  <Clock className="w-4 h-4 mr-1" />
                  {delivery.distance}
                </div>
              </div>
              
              <CardContent className="p-4 bg-white">
                <p className="font-semibold text-slate-900 mb-3">{delivery.customerName}</p>
                
                <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
                  <div className="relative">
                    <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm z-10"></div>
                    <p className="text-xs text-muted-foreground mb-0.5">Pickup</p>
                    <p className="text-sm font-medium text-slate-700 truncate">{delivery.pickup}</p>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-primary border-2 border-white shadow-sm z-10"></div>
                    <p className="text-xs text-muted-foreground mb-0.5">Drop-off</p>
                    <p className="text-sm font-medium text-slate-700 truncate">{delivery.dropoff}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
