import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PackageSearch, ChevronRight, Phone } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export default function Login() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/dashboard");
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col px-6 bg-white">
      <div className="flex-1 flex flex-col justify-center items-center text-center mt-[-10vh]">
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-8">
          <PackageSearch className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">DriverTrack</h1>
        <p className="text-muted-foreground mb-12">Manage your deliveries efficiently</p>

        {step === "phone" ? (
          <form onSubmit={handleSendOtp} className="w-full space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Phone className="w-5 h-5" />
                </div>
                <Input 
                  type="tel" 
                  placeholder="Enter phone number" 
                  className="pl-10 h-14 text-lg rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-primary focus-visible:ring-1 focus-visible:ring-primary shadow-sm"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-testid="input-phone"
                />
              </div>
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-lg font-medium shadow-md shadow-primary/20"
              disabled={isLoading || !phone}
              data-testid="button-send-otp"
            >
              {isLoading ? "Sending..." : "Send OTP"}
              {!isLoading && <ChevronRight className="w-5 h-5 ml-2" />}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="w-full space-y-8 animate-in slide-in-from-right-4">
            <div className="space-y-4 flex flex-col items-center">
              <p className="text-sm text-muted-foreground">
                Enter the 6-digit code sent to <br/>
                <span className="font-semibold text-slate-900">{phone}</span>
              </p>
              
              <InputOTP 
                maxLength={6} 
                value={otp}
                onChange={setOtp}
                data-testid="input-otp"
              >
                <InputOTPGroup className="gap-2">
                  <InputOTPSlot index={0} className="w-12 h-14 rounded-xl border text-xl" />
                  <InputOTPSlot index={1} className="w-12 h-14 rounded-xl border text-xl" />
                  <InputOTPSlot index={2} className="w-12 h-14 rounded-xl border text-xl" />
                  <InputOTPSlot index={3} className="w-12 h-14 rounded-xl border text-xl" />
                  <InputOTPSlot index={4} className="w-12 h-14 rounded-xl border text-xl" />
                  <InputOTPSlot index={5} className="w-12 h-14 rounded-xl border text-xl" />
                </InputOTPGroup>
              </InputOTP>
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-lg font-medium shadow-md shadow-primary/20"
              disabled={isLoading || otp.length !== 6}
              data-testid="button-verify-otp"
            >
              {isLoading ? "Verifying..." : "Verify & Login"}
            </Button>

            <button 
              type="button"
              onClick={() => setStep("phone")}
              className="text-sm text-primary font-medium"
            >
              Change Phone Number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
