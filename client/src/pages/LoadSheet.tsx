import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, MapPin, CheckCircle2, Download, Save } from "lucide-react";
import { MOCK_DELIVERIES } from "./Dashboard";
import { Badge } from "@/components/ui/badge";

type Stage = {
  id: number;
  type: string;
  location: string;
  address: string;
  arrivalTime: string | null;
  departureTime: string | null;
  status: "pending" | "in-progress" | "completed";
};

export default function LoadSheet() {
  const [, setLocation] = useLocation();
  const { id } = useParams();
  
  const delivery = MOCK_DELIVERIES.find(d => d.id === id) || MOCK_DELIVERIES[0];
  
  const [stages, setStages] = useState<Stage[]>([
    {
      id: 1,
      type: "pickup",
      location: "Depot / Start Location",
      address: delivery.pickup,
      arrivalTime: "08:15 AM",
      departureTime: "08:45 AM",
      status: "completed"
    },
    {
      id: 2,
      type: "dropoff",
      location: "Customer Drop-off",
      address: delivery.dropoff,
      arrivalTime: null,
      departureTime: null,
      status: "pending"
    }
  ]);

  const handleAction = (stageId: number, action: "arrive" | "depart") => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setStages(stages.map(stage => {
      if (stage.id === stageId) {
        if (action === "arrive") return { ...stage, arrivalTime: now, status: "in-progress" };
        if (action === "depart") return { ...stage, departureTime: now, status: "completed" };
      }
      return stage;
    }));
  };

  const isAllCompleted = stages.every(s => s.status === "completed");

  return (
    <div className="flex flex-col h-full bg-slate-50 animate-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-4 py-4 pt-6 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <Button variant="ghost" size="icon" onClick={() => setLocation(`/delivery/${delivery.id}`)} className="rounded-full text-white hover:bg-white/20 hover:text-white">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div>
          <h1 className="text-lg font-bold">Load Sheet</h1>
          <p className="text-primary-foreground/80 text-xs font-medium">{delivery.id}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Tracker */}
        <div className="bg-white rounded-3xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
          <h2 className="font-bold text-slate-800 mb-6 text-lg border-b pb-3">Tracking Log</h2>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            {stages.map((stage, index) => (
              <div key={stage.id} className="relative flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 ${
                  stage.status === 'completed' ? 'bg-green-100 text-green-600 border-2 border-green-500' :
                  stage.status === 'in-progress' ? 'bg-blue-100 text-blue-600 border-2 border-blue-500' :
                  'bg-slate-100 text-slate-400 border-2 border-slate-300'
                }`}>
                  {stage.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : 
                   stage.type === 'pickup' ? <MapPin className="w-5 h-5" /> : 
                   <MapPin className="w-5 h-5" />}
                </div>
                
                <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-slate-800">{stage.location}</h3>
                    <Badge variant={stage.status === 'completed' ? "default" : "outline"} className={
                      stage.status === 'completed' ? 'bg-green-500 hover:bg-green-600' : ''
                    }>
                      {stage.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 line-clamp-1">{stage.address}</p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white p-2 rounded-xl border border-slate-100 flex flex-col">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold flex items-center gap-1 mb-1">
                        <Clock className="w-3 h-3" /> Arrival
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {stage.arrivalTime || "--:--"}
                      </span>
                    </div>
                    <div className="bg-white p-2 rounded-xl border border-slate-100 flex flex-col">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold flex items-center gap-1 mb-1">
                        <Clock className="w-3 h-3" /> Depart
                      </span>
                      <span className="font-semibold text-slate-800 text-sm">
                        {stage.departureTime || "--:--"}
                      </span>
                    </div>
                  </div>

                  {/* Actions for current active stage */}
                  {stage.status !== "completed" && (
                    <div className="flex gap-2 mt-2">
                      {!stage.arrivalTime && (
                        <Button 
                          className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                          onClick={() => handleAction(stage.id, "arrive")}
                        >
                          Mark Arrived
                        </Button>
                      )}
                      {stage.arrivalTime && !stage.departureTime && (
                        <Button 
                          className="flex-1 rounded-xl bg-green-600 hover:bg-green-700 text-white shadow-sm"
                          onClick={() => handleAction(stage.id, "depart")}
                        >
                          Mark Departed
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Action Footer */}
      <div className="bg-white p-4 border-t border-slate-200 pb-safe space-y-3 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
        {isAllCompleted ? (
          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20"
            onClick={() => setLocation("/dashboard")}
          >
            End Delivery
          </Button>
        ) : null}
        
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 h-12 rounded-xl font-medium border-slate-300 text-slate-700">
            <Save className="w-4 h-4 mr-2" /> Save Draft
          </Button>
          <Button variant="secondary" className="flex-1 h-12 rounded-xl font-medium bg-slate-100 text-slate-800">
            <Download className="w-4 h-4 mr-2" /> Download
          </Button>
        </div>
      </div>
    </div>
  );
}
