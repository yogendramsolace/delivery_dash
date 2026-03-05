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
      <div className={cn(
        "px-6 pt-6 pb-12 rounded-b-[2rem] shadow-sm text-white transition-colors duration-500",
        isOnline ? "bg-primary" : "bg-slate-800"
      )}>
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                isOnline ? "bg-green-400" : "bg-slate-400"
              )}></div>
              <span className="text-xs font-medium text-white/80">
                {isOnline ? "You're Online" : "You're Offline"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <Switch 
                checked={isOnline} 
                onCheckedChange={setIsOnline}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
            <div className="relative">
              <Avatar className="w-12 h-12 border-2 border-white/20">
                <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop" />
                <AvatarFallback className="bg-primary-foreground text-primary">J</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
        
        <Card className="bg-white/10 border-none text-white shadow-none backdrop-blur-md">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-white/80 text-sm">Welcome back,</p>
                <h2 className="text-xl font-bold">John</h2>
              </div>
              <Badge variant="outline" className={cn(
                "border-none",
                isOnline ? "bg-white/20 text-white" : "bg-slate-700 text-slate-300"
              )}>
                {isOnline ? "Active" : "Away"}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <p className="text-white/60 text-xs">Vehicle</p>
                <p className="font-medium">Ford Transit (XYZ-7890)</p>
              </div>
              <div>
                <p className="text-white/60 text-xs">Contact</p>
                <p className="font-medium">+1 234 567 8900</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deliveries List */}
      <div className={cn(
        "px-4 -mt-6 transition-opacity duration-300",
        !isOnline && "opacity-50 pointer-events-none select-none"
      )}>
        <div className="flex justify-between items-end mb-4 px-2">
          <h3 className="font-bold text-slate-800 text-lg">Today's Deliveries</h3>
          <span className="text-primary text-sm font-medium">3 Total</span>
        </div>

        {!isOnline && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-dashed border-slate-300 mb-4">
            <p className="text-slate-500 font-medium italic">Go online to start receiving and managing deliveries</p>
          </div>
        )}

        <div className="space-y-4">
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
