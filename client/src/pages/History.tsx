import { useState } from "react";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_DELIVERIES } from "./Dashboard";
import { MapPin, Calendar, Clock } from "lucide-react";

// Add some completed and more pending to make history look realistic
type DeliveryWithDate = typeof MOCK_DELIVERIES[0] & { date?: string };

const HISTORY_DATA: DeliveryWithDate[] = [
  ...MOCK_DELIVERIES.map(d => ({ ...d, date: "Today" })),
  {
    id: "DEL-4920",
    customerName: "Robert Fox",
    pickup: "Warehouse A",
    dropoff: "7820 Willow Ave",
    distance: "5.4 km",
    status: "Completed",
    vehicleNumber: "XYZ-7890",
    route: "Via Suburbs",
    date: "Today"
  },
  {
    id: "DEL-4919",
    customerName: "Emily Chen",
    pickup: "Warehouse C",
    dropoff: "1200 Market St",
    distance: "9.1 km",
    status: "Completed",
    vehicleNumber: "XYZ-7890",
    route: "Via Highway",
    date: "Yesterday"
  }
];

export default function History() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Pending": return "bg-amber-100 text-amber-700 border-amber-200";
      case "Completed": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const filteredData = activeTab === "all" 
    ? HISTORY_DATA 
    : HISTORY_DATA.filter(d => d.status.toLowerCase() === activeTab.replace("-", " "));

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-6 animate-in fade-in duration-300">
      <div className="bg-white px-6 py-6 border-b border-slate-100 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Delivery History</h1>
        
        <Tabs defaultValue="all" onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full h-12 p-1 bg-slate-100 rounded-xl grid grid-cols-4">
            <TabsTrigger value="all" className="rounded-lg text-xs font-semibold data-[state=active]:shadow-sm">All</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg text-xs font-semibold data-[state=active]:shadow-sm">Pending</TabsTrigger>
            <TabsTrigger value="in-progress" className="rounded-lg text-xs font-semibold data-[state=active]:shadow-sm truncate">Active</TabsTrigger>
            <TabsTrigger value="completed" className="rounded-lg text-xs font-semibold data-[state=active]:shadow-sm">Done</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="p-4 space-y-4">
        {filteredData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-800">No deliveries found</h3>
            <p className="text-muted-foreground text-sm">Try selecting a different tab.</p>
          </div>
        ) : (
          filteredData.map((delivery) => (
            <Card 
              key={delivery.id} 
              className="border border-slate-100 shadow-sm rounded-2xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow bg-white"
              onClick={() => setLocation(`/delivery/${delivery.id}`)}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-xs font-bold text-muted-foreground block mb-1">{delivery.date || "Today"}</span>
                    <h3 className="font-bold text-slate-800">{delivery.id}</h3>
                  </div>
                  <Badge className={getStatusColor(delivery.status)} variant="outline">
                    {delivery.status}
                  </Badge>
                </div>
                
                <p className="font-medium text-slate-700 text-sm mb-4">{delivery.customerName}</p>
                
                <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5 truncate flex-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{delivery.dropoff}</span>
                  </div>
                  <div className="flex items-center gap-1.5 ml-2 font-medium shrink-0">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {delivery.distance}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
