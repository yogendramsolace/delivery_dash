import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, MapPin, Navigation, User, Truck, Map, Phone, MessageSquare, Download, Home } from "lucide-react";
import { MOCK_DELIVERIES } from "./Dashboard";

export default function DeliveryDetail() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  
  const delivery = MOCK_DELIVERIES.find(d => d.id === id) || MOCK_DELIVERIES[0];

  return (
    <div className="flex flex-col h-full bg-slate-50 animate-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/dashboard")} className="rounded-full">
            <ArrowLeft className="w-6 h-6 text-slate-700" />
          </Button>
          <h1 className="text-lg font-bold text-slate-900">Delivery Details</h1>
        </div>
        <Button variant="outline" size="sm" className="rounded-xl border-slate-200 text-slate-600 h-9">
          <Download className="w-4 h-4 mr-2" /> Sheet
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Map Mockup */}
        <div className="w-full h-40 bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center border border-slate-200 shadow-inner">
          {/* Faux map background */}
          <div className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CgkJPGcgc3Ryb2tlPSIjOTQ5NGQzIiBzdHJva2Utd2lkdGg9IjAuNSI+CgkJCTxwYXRoIGQ9Ik0wIDQwbDQwLTQwIiAvPgoJCQk8cGF0aCBkPSJNMCAwbDQwIDQwIiAvPgoJCTwvZz4KCTwvc3ZnPg==')]"></div>
          
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Navigation className="w-3 h-3 text-primary" />
            {delivery.distance}
          </div>
          
          <Button variant="secondary" className="relative z-10 rounded-full shadow-md">
            <Map className="w-4 h-4 mr-2" /> Open in Maps
          </Button>
        </div>

        {/* Customer Info */}
        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Customer</p>
                <p className="font-bold text-slate-900">{delivery.customerName}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="rounded-full bg-blue-50 text-blue-600 border-none h-10 w-10">
                <Phone className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full bg-green-50 text-green-600 border-none h-10 w-10">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Updated Route Details with Depot and inline controls */}
        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl">
          <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">Route Tracking</h3>
          </div>
          <CardContent className="p-4">
            <div className="relative pl-8 space-y-8 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200">
              {/* Depot */}
              <div className="relative">
                <div className="absolute -left-8 top-0.5 w-4 h-4 rounded-full bg-slate-100 border-2 border-slate-400 shadow-sm z-10 flex items-center justify-center">
                  <Home className="w-2.5 h-2.5 text-slate-600" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Depot</p>
                      <p className="text-sm font-medium text-slate-800 leading-snug truncate">Main Logistics Center</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg border-slate-200 px-3 flex-1">Arrive</Button>
                  </div>
                </div>
              </div>

              {/* Pickup */}
              <div className="relative">
                <div className="absolute -left-8 top-0.5 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-500 shadow-sm z-10 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">Pickup</p>
                      <p className="text-sm font-medium text-slate-800 leading-snug truncate">{delivery.pickup}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg border-blue-200 text-blue-600 px-3 flex-1">Arrive</Button>
                    <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg border-blue-200 text-blue-600 px-3 flex-1">Depart</Button>
                  </div>
                </div>
              </div>
              
              {/* Drop-off */}
              <div className="relative">
                <div className="absolute -left-8 top-0.5 w-4 h-4 rounded-full bg-primary/20 border-2 border-primary shadow-sm z-10 flex items-center justify-center">
                  <MapPin className="w-2.5 h-2.5 text-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Drop-off</p>
                      <p className="text-sm font-medium text-slate-800 leading-snug truncate">{delivery.dropoff}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg border-primary/30 text-primary px-3 flex-1">Arrive</Button>
                    <Button size="sm" variant="outline" className="h-8 text-[10px] rounded-lg border-primary/30 text-primary px-3 flex-1">End</Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Meta */}
        <div className="grid grid-cols-2 gap-3 mb-24">
          <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
              <Truck className="w-6 h-6 text-slate-400" />
              <div>
                <p className="text-xs text-muted-foreground">Vehicle</p>
                <p className="font-semibold text-sm text-slate-800">{delivery.vehicleNumber}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
              <span className="font-bold text-slate-400 text-lg">ID</span>
              <div>
                <p className="text-xs text-muted-foreground">Delivery ID</p>
                <p className="font-semibold text-sm text-slate-800">{delivery.id}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Area Fixed to Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 pb-safe shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
        <Button 
          className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25"
          onClick={() => setLocation(`/load-sheet/${delivery.id}`)}
          data-testid="button-start-delivery"
        >
          {delivery.status === "Pending" ? "View Full Load Sheet" : "Update Load Sheet"}
        </Button>
      </div>
    </div>
  );
}
