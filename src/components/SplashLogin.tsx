import { Button } from "./ui/button";
import { Droplets } from "lucide-react";

interface SplashLoginProps {
  onSelectRole: (role: 'officer' | 'public') => void;
}

export function SplashLogin({ onSelectRole }: SplashLoginProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Water ripple effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div className="mb-8 bg-white/20 backdrop-blur-sm p-8 rounded-full shadow-2xl">
          <Droplets className="w-24 h-24 text-white" strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h1 className="text-white text-center mb-2">
          FloodIntelli
        </h1>
        <h2 className="text-white/90 text-center mb-4">
          Smart Water Level System
        </h2>

        {/* Tagline */}
        <p className="text-white/80 text-center mb-12 max-w-xs">
          AI + GIS + Community for Safer Coasts
        </p>

        {/* Buttons */}
        <div className="w-full max-w-xs space-y-4">
          <Button 
            onClick={() => onSelectRole('officer')}
            className="w-full bg-white text-[#2196F3] hover:bg-white/90 shadow-lg h-14 rounded-2xl"
          >
            🎖️ Field Officer Login
          </Button>
          <Button 
            onClick={() => onSelectRole('public')}
            className="w-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm shadow-lg h-14 rounded-2xl border-2 border-white/30"
          >
            👤 Public User Login
          </Button>
        </div>
      </div>
    </div>
  );
}
