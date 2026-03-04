import { ReactNode } from "react";
import BottomNav from "./BottomNav";
import { useLocation } from "wouter";

export default function MobileLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const isAuthScreen = location === "/" || location === "/login";

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-8">
      <div className="mobile-container w-full h-full max-h-[100dvh]">
        {/* Status Bar Mock (optional) */}
        <div className="h-12 w-full bg-transparent flex justify-between items-end px-6 pb-2 text-xs font-medium z-50 absolute top-0 left-0 pointer-events-none">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M1 9.5C1 10.3284 1.67157 11 2.5 11H3V7H1V9.5ZM5 11H7V4.5H5V11ZM9 11H11V2H9V11ZM13 0.5V11H14.5C15.3284 11 16 10.3284 16 9.5V0.5H13Z"/></svg>
            <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M7.49967 0C4.30018 0 1.3411 1.03666 -0.000244141 2.76634L7.49967 12L14.9996 2.76634C13.6582 1.03666 10.6992 0 7.49967 0ZM7.49967 2.12586C9.99268 2.12586 12.2984 2.8711 13.5658 4.09341L7.49967 11.5645L1.43354 4.09341C2.70087 2.8711 5.00667 2.12586 7.49967 2.12586Z"/></svg>
            <svg width="22" height="12" viewBox="0 0 22 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0 3.5C0 1.567 1.567 0 3.5 0H16.5C18.433 0 20 1.567 20 3.5V8.5C20 10.433 18.433 12 16.5 12H3.5C1.567 12 0 10.433 0 8.5V3.5ZM3.5 1.5C2.39543 1.5 1.5 2.39543 1.5 3.5V8.5C1.5 9.60457 2.39543 10.5 3.5 10.5H16.5C17.6046 10.5 18.5 9.60457 18.5 8.5V3.5C18.5 2.39543 17.6046 1.5 16.5 1.5H3.5Z"/><path d="M22 4V8C22 8 21 8 21 7V5C21 4 22 4 22 4Z"/></svg>
          </div>
        </div>

        <div className="mobile-content pt-12">
          {children}
        </div>
        
        {!isAuthScreen && <BottomNav />}
      </div>
    </div>
  );
}
