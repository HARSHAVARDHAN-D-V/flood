import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Building2, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface AdminDashboardProps {
  onNavigate: (screen: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const chartData = [
    { time: "00:00", site1: 4.1, site2: 3.8, site3: 4.5 },
    { time: "04:00", site1: 4.2, site2: 3.9, site3: 4.6 },
    { time: "08:00", site1: 4.3, site2: 4.0, site3: 4.7 },
    { time: "12:00", site1: 4.35, site2: 4.1, site3: 4.8 },
    { time: "16:00", site1: 4.5, site2: 4.3, site3: 4.9 },
    { time: "20:00", site1: 4.6, site2: 4.4, site3: 5.0 },
  ];

  const alerts = [
    { id: 1, site: "Site 27 - Ganga Barrage", level: "High", message: "Water level rising rapidly", status: "critical" },
    { id: 2, site: "Site 15 - Downstream", level: "Medium", message: "Steady increase observed", status: "warning" },
    { id: 3, site: "Site 8 - Tributary", level: "Normal", message: "All systems normal", status: "safe" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2196F3] text-white p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onNavigate('splash')}
              className="text-white hover:bg-white/20 mr-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <h3 className="text-white">Central Dashboard</h3>
          </div>
          <Building2 className="w-6 h-6" />
        </div>
        <p className="text-white/80 ml-12">Flood Monitoring Command Center</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="live" className="w-full">
        <TabsList className="w-full grid grid-cols-4 bg-white shadow-sm h-14">
          <TabsTrigger value="live" className="data-[state=active]:bg-blue-50 data-[state=active]:text-[#2196F3]">
            Live Data
          </TabsTrigger>
          <TabsTrigger value="predictions" className="data-[state=active]:bg-blue-50 data-[state=active]:text-[#2196F3]">
            Predictions
          </TabsTrigger>
          <TabsTrigger value="complaints" className="data-[state=active]:bg-blue-50 data-[state=active]:text-[#2196F3]">
            Complaints
          </TabsTrigger>
          <TabsTrigger value="rescue" className="data-[state=active]:bg-blue-50 data-[state=active]:text-[#2196F3]">
            Rescue
          </TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="p-6 space-y-4">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-4 rounded-2xl shadow-md border-0 text-center">
              <p className="text-gray-500 mb-1">Active Sites</p>
              <p className="text-[#2196F3]">34</p>
            </Card>
            <Card className="p-4 rounded-2xl shadow-md border-0 text-center">
              <p className="text-gray-500 mb-1">Alerts</p>
              <p className="text-orange-600">8</p>
            </Card>
            <Card className="p-4 rounded-2xl shadow-md border-0 text-center">
              <p className="text-gray-500 mb-1">Officers</p>
              <p className="text-green-600">27</p>
            </Card>
          </div>

          {/* Chart */}
          <Card className="p-4 rounded-2xl shadow-md border-0">
            <h4 className="text-gray-900 mb-4">Multi-Site Water Levels</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 11 }}
                  stroke="#9ca3af"
                />
                <YAxis 
                  tick={{ fontSize: 11 }}
                  stroke="#9ca3af"
                  domain={[3.5, 5.5]}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: 'none', 
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line 
                  type="monotone" 
                  dataKey="site1" 
                  stroke="#2196F3" 
                  strokeWidth={2}
                  name="Site 27"
                />
                <Line 
                  type="monotone" 
                  dataKey="site2" 
                  stroke="#4CAF50" 
                  strokeWidth={2}
                  name="Site 15"
                />
                <Line 
                  type="monotone" 
                  dataKey="site3" 
                  stroke="#FF9800" 
                  strokeWidth={2}
                  name="Site 8"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Map */}
          <Card className="p-4 rounded-2xl shadow-md border-0">
            <h4 className="text-gray-900 mb-4">Site Locations</h4>
            <div className="relative h-48 bg-gradient-to-br from-blue-50 to-gray-50 rounded-xl">
              {/* Simulated map with gauge sites */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Site pins */}
                  <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                  <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-yellow-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute top-2/3 right-1/3 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
                  <div className="absolute bottom-1/4 left-1/3 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Alert List */}
          <div className="space-y-3">
            <h4 className="text-gray-900">Recent Alerts</h4>
            {alerts.map((alert) => (
              <Card key={alert.id} className="p-4 rounded-2xl shadow-md border-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-gray-900">{alert.site}</p>
                      <Badge 
                        variant={alert.status === 'critical' ? 'destructive' : alert.status === 'warning' ? 'default' : 'secondary'}
                        className="rounded-full"
                      >
                        {alert.level}
                      </Badge>
                    </div>
                    <p className="text-gray-600">{alert.message}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    alert.status === 'critical' ? 'bg-red-500' :
                    alert.status === 'warning' ? 'bg-orange-500' :
                    'bg-green-500'
                  }`}></div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="p-6">
          <Card className="p-8 rounded-2xl shadow-md border-0 text-center">
            <p className="text-gray-500">Prediction models and forecasts would appear here</p>
          </Card>
        </TabsContent>

        <TabsContent value="complaints" className="p-6">
          <Card className="p-8 rounded-2xl shadow-md border-0 text-center">
            <p className="text-gray-500">Public complaints and reports would appear here</p>
          </Card>
        </TabsContent>

        <TabsContent value="rescue" className="p-6">
          <Card className="p-8 rounded-2xl shadow-md border-0 text-center">
            <p className="text-gray-500">Rescue operations and emergency response would appear here</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
