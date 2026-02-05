import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Camera, BarChart3, AlertTriangle, MapPin, Plus, Bell } from "lucide-react";

interface OfficerDashboardProps {
  onNavigate: (screen: string) => void;
}

export function OfficerDashboard({ onNavigate }: OfficerDashboardProps) {
  const tiles = [
    {
      title: "Take Water-Level Reading",
      icon: Camera,
      color: "bg-blue-500",
      screen: "capture"
    },
    {
      title: "Past Readings",
      icon: BarChart3,
      color: "bg-green-500",
      screen: "dashboard"
    },
    {
      title: "Complaint Dashboard",
      icon: AlertTriangle,
      color: "bg-orange-500",
      screen: "dashboard"
    },
    {
      title: "Flood Prediction Map",
      icon: MapPin,
      color: "bg-purple-500",
      screen: "prediction"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-[#2196F3] text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-white/80 mb-1">Welcome Officer</p>
            <h2 className="text-white">Ramesh Kumar</h2>
          </div>
          <Bell className="w-6 h-6" />
        </div>
        <p className="text-white/90">
          Site ID: 27 (Ganga Barrage)
        </p>
      </div>

      {/* Dashboard Grid */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          {tiles.map((tile, index) => (
            <Card 
              key={index}
              onClick={() => onNavigate(tile.screen)}
              className="p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-lg transition-shadow rounded-2xl border-0 shadow-md"
            >
              <div className={`${tile.color} p-4 rounded-full mb-3`}>
                <tile.icon className="w-8 h-8 text-white" />
              </div>
              <p className="text-gray-700">{tile.title}</p>
            </Card>
          ))}
        </div>

        {/* Alert Bar */}
        <Card className="bg-orange-50 border-orange-200 p-4 rounded-2xl border">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-orange-900 mb-1">Alert</p>
              <p className="text-orange-700">
                Water level rising 0.4m at downstream site
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Floating Action Button */}
      <Button 
        onClick={() => onNavigate('capture')}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-[#2196F3] hover:bg-[#1976D2] shadow-xl"
      >
        <Plus className="w-8 h-8" />
      </Button>
    </div>
  );
}
