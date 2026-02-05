import { useState } from "react";
import { SplashLogin } from "./components/SplashLogin";
import { OfficerDashboard } from "./components/OfficerDashboard";
import { CaptureReading } from "./components/CaptureReading";
import { UploadConfirmation } from "./components/UploadConfirmation";
import { ComplaintBox } from "./components/ComplaintBox";
import { FloodPrediction } from "./components/FloodPrediction";
import { VulnerabilityMap } from "./components/VulnerabilityMap";
import { AdminDashboard } from "./components/AdminDashboard";
import { Settings } from "./components/Settings";

type Screen = 
  | "splash" 
  | "dashboard" 
  | "capture" 
  | "confirmation" 
  | "complaint" 
  | "prediction" 
  | "vulnerability" 
  | "admin" 
  | "settings";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [userRole, setUserRole] = useState<"officer" | "public" | null>(null);

  const handleSelectRole = (role: "officer" | "public") => {
    setUserRole(role);
    if (role === "officer") {
      setCurrentScreen("dashboard");
    } else {
      setCurrentScreen("complaint");
    }
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  // Mobile container wrapper
  const MobileContainer = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
        {children}
      </div>
    </div>
  );

  return (
    <MobileContainer>
      {currentScreen === "splash" && (
        <SplashLogin onSelectRole={handleSelectRole} />
      )}
      {currentScreen === "dashboard" && (
        <OfficerDashboard onNavigate={handleNavigate} />
      )}
      {currentScreen === "capture" && (
        <CaptureReading onNavigate={handleNavigate} />
      )}
      {currentScreen === "confirmation" && (
        <UploadConfirmation onNavigate={handleNavigate} />
      )}
      {currentScreen === "complaint" && (
        <ComplaintBox onNavigate={handleNavigate} />
      )}
      {currentScreen === "prediction" && (
        <FloodPrediction onNavigate={handleNavigate} />
      )}
      {currentScreen === "vulnerability" && (
        <VulnerabilityMap onNavigate={handleNavigate} />
      )}
      {currentScreen === "admin" && (
        <AdminDashboard onNavigate={handleNavigate} />
      )}
      {currentScreen === "settings" && (
        <Settings onNavigate={handleNavigate} />
      )}
    </MobileContainer>
  );
}
