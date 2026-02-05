import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowLeft, TrendingUp, Gauge, Clock } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface FloodPredictionProps {
  onNavigate: (screen: string) => void;
}

export function FloodPrediction({ onNavigate }: FloodPredictionProps) {
  const chartData = [
    { time: "06:00", level: 3.8 },
    { time: "08:00", level: 4.0 },
    { time: "10:00", level: 4.2 },
    { time: "12:00", level: 4.35 },
    { time: "14:00", level: 4.5 },
    { time: "16:00", level: 4.7 },
    { time: "18:00", level: 4.85 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2196F3] text-white p-4 flex items-center">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('dashboard')}
          className="text-white hover:bg-white/20 mr-2"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h3 className="text-white">AI-GIS Flood Forecast</h3>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Data Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 rounded-2xl shadow-md border-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Gauge className="w-5 h-5 text-[#2196F3]" />
              </div>
            </div>
            <p className="text-gray-500 mb-1">Current Level</p>
            <p className="text-gray-900">4.35 m</p>
          </Card>

          <Card className="p-4 rounded-2xl shadow-md border-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-orange-100 p-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-orange-500" />
              </div>
            </div>
            <p className="text-gray-500 mb-1">Predicted Rise</p>
            <p className="text-orange-600">+0.5 m in 6 hrs</p>
          </Card>
        </div>

        {/* Map Preview */}
        <Card className="p-4 rounded-2xl shadow-md border-0">
          <h4 className="text-gray-900 mb-4">Flood Risk Map</h4>
          <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl overflow-hidden">
            {/* Simulated map with zones */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Safe zone (blue) */}
                <div className="absolute top-0 left-0 w-1/2 h-full bg-blue-200/50"></div>
                {/* Warning zone (yellow) */}
                <div className="absolute top-0 right-0 w-1/3 h-2/3 bg-yellow-200/50"></div>
                {/* Danger zone (red) */}
                <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-red-200/50"></div>
                
                {/* Location pins */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-green-600 rounded-full border-2 border-white shadow-lg"></div>
                <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-red-600 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
              </div>
            </div>
            
            {/* Legend */}
            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md">
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Safe</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span>Warning</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span>Danger</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Chart */}
        <Card className="p-4 rounded-2xl shadow-md border-0">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-gray-900">Water Level vs Time</h4>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
                domain={[3.5, 5]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: 'none', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                }}
              />
              <Line 
                type="monotone" 
                dataKey="level" 
                stroke="#2196F3" 
                strokeWidth={3}
                dot={{ fill: '#2196F3', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-center text-gray-500 mt-2">Showing 12-hour forecast</p>
        </Card>

        {/* View Full Map Button */}
        <Button 
          onClick={() => onNavigate('vulnerability')}
          className="w-full bg-[#2196F3] hover:bg-[#1976D2] h-12 rounded-2xl"
        >
          View Full Vulnerability Map
        </Button>
      </div>
    </div>
  );
}
