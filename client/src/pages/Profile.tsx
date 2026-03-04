import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Settings, LogOut, Phone, Mail, Shield, Car, FileText, Bell, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Profile() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 pb-8 animate-in fade-in duration-300">
      {/* Profile Header */}
      <div className="bg-white px-6 pt-8 pb-6 shadow-sm flex flex-col items-center border-b border-slate-100">
        <div className="relative mb-4">
          <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
            <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop" />
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl">J</AvatarFallback>
          </Avatar>
          <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary/90 transition">
            <Settings className="w-4 h-4" />
          </button>
        </div>
        
        <h1 className="text-2xl font-bold text-slate-900">John</h1>
        <p className="text-muted-foreground font-medium">Senior Driver</p>
        
        <div className="flex gap-2 mt-4">
          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">Verified</Badge>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">4.9 ★ Rating</Badge>
        </div>
      </div>

      <div className="p-4 space-y-4">
        
        {/* Contact Info */}
        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Personal Information</h3>
          </div>
          <CardContent className="p-0">
            <div className="flex items-center p-4 border-b border-slate-50">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Phone Number</p>
                <p className="font-medium text-slate-800">+1 (555) 234-5678</p>
              </div>
            </div>
            <div className="flex items-center p-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Email Address</p>
                <p className="font-medium text-slate-800">john@drivertrack.com</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Info */}
        <Card className="border-none shadow-[0_2px_10px_rgba(0,0,0,0.04)] rounded-2xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vehicle & Documents</h3>
          </div>
          <CardContent className="p-0">
            <div className="flex items-center p-4 border-b border-slate-50">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4">
                <Car className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Assigned Vehicle</p>
                <p className="font-medium text-slate-800">Ford Transit 2023</p>
              </div>
              <span className="text-sm font-bold bg-slate-100 px-2 py-1 rounded text-slate-600">XYZ-7890</span>
            </div>
            
            <button className="w-full flex items-center p-4 border-b border-slate-50 hover:bg-slate-50 transition text-left">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-800">Driver License</p>
                <p className="text-xs text-green-600 font-medium">Valid until Dec 2025</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            <button className="w-full flex items-center p-4 border-b border-slate-50 hover:bg-slate-50 transition text-left">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-800">Insurance Documents</p>
                <p className="text-xs text-muted-foreground">Tap to view</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            <button className="w-full flex items-center p-4 border-b border-slate-50 hover:bg-slate-50 transition text-left">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-800">Registration Certificate (RC)</p>
                <p className="text-xs text-green-600 font-medium">Verified</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            <button className="w-full flex items-center p-4 hover:bg-slate-50 transition text-left">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mr-4">
                <Shield className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-800">Vehicle Permit</p>
                <p className="text-xs text-muted-foreground">National Permit Valid</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
          </CardContent>
        </Card>

        {/* Preferences */}
        <div className="mt-6 mb-2 space-y-3">
          <button className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-slate-100 active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-slate-500" />
              <span className="font-medium text-slate-700">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full bg-red-50 rounded-2xl p-4 flex items-center justify-center gap-2 border border-red-100 active:scale-[0.98] transition-transform mt-6"
            data-testid="button-logout"
          >
            <LogOut className="w-5 h-5 text-red-600" />
            <span className="font-bold text-red-600">Log Out</span>
          </button>
        </div>
        
      </div>
    </div>
  );
}

// Needed to import Badge here since we used it.
import { Badge } from "@/components/ui/badge";
