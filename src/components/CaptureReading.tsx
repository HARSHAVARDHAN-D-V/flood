import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Camera, MapPin, Clock, Wifi, WifiOff, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CaptureReadingProps {
  onNavigate: (screen: string) => void;
}

export function CaptureReading({ onNavigate }: CaptureReadingProps) {
  const [captured, setCaptured] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-sm p-4 flex items-center justify-between text-white">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('dashboard')}
          className="text-white hover:bg-white/20"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h3 className="text-white">Capture Reading</h3>
        <WifiOff className="w-5 h-5 text-red-400" />
      </div>

      {/* Camera View */}
      <div className="flex-1 relative">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1679311563186-8f82903730fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9vZCUyMG1vbml0b3JpbmclMjB3YXRlciUyMGxldmVsfGVufDF8fHx8MTc2MDQ0MDgxOHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Water level"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay line */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full px-8">
            <div className="border-t-2 border-[#4CAF50] relative shadow-lg">
              <div className="absolute -top-3 left-0 right-0 text-center">
                <span className="bg-[#4CAF50] text-white px-4 py-1 rounded-full shadow-lg inline-block">
                  Detected water level
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Detection Box */}
        <Card className="absolute bottom-32 left-6 right-6 bg-black/70 backdrop-blur-md border-[#4CAF50] text-white p-4 rounded-2xl">
          <p className="text-white/70 mb-1">AI Detected Level:</p>
          <p className="text-[#4CAF50]">4.35 m</p>
        </Card>
      </div>

      {/* Bottom Controls */}
      <div className="bg-black/80 backdrop-blur-sm p-6 space-y-4">
        {/* Info Bar */}
        <div className="flex items-center justify-around text-white/70 mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>26.45N, 82.33E</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>11:32 AM</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={() => setCaptured(true)}
            className="w-full bg-[#2196F3] hover:bg-[#1976D2] h-12 rounded-2xl"
          >
            <Camera className="w-5 h-5 mr-2" />
            Capture & Analyze
          </Button>
          <Button 
            onClick={() => onNavigate('confirmation')}
            className="w-full bg-[#4CAF50] hover:bg-[#45a049] h-12 rounded-2xl"
          >
            Confirm Reading
          </Button>
        </div>

        {/* Site Info */}
        <p className="text-center text-white/60">
          Site ID: 27 - Ganga Barrage
        </p>
      </div>
    </div>
  );
}
