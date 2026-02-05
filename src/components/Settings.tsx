import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { ArrowLeft, RefreshCw, User, HelpCircle, LogOut, Wifi } from "lucide-react";

interface SettingsProps {
  onNavigate: (screen: string) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const menuItems = [
    { icon: RefreshCw, label: "Sync Data", description: "Last synced 2 mins ago", action: () => {} },
    { icon: User, label: "View Profile", description: "Edit your information", action: () => {} },
    { icon: HelpCircle, label: "Help & Support", description: "Get assistance", action: () => {} },
    { icon: LogOut, label: "Logout", description: "Sign out of your account", action: () => onNavigate('splash') },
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
        <h3 className="text-white">Settings & Profile</h3>
      </div>

      {/* Profile Section */}
      <div className="p-6">
        <Card className="p-6 rounded-2xl shadow-md border-0 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh" />
              <AvatarFallback>RK</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-gray-900 mb-1">Officer Ramesh Kumar</h3>
              <p className="text-gray-600 mb-2">Field Officer • Site 27</p>
              <Badge className="bg-[#4CAF50] hover:bg-[#45a049] rounded-full">
                Active
              </Badge>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-gray-500 mb-1">Site ID</p>
                <p className="text-gray-900">27</p>
              </div>
              <div>
                <p className="text-gray-500 mb-1">Location</p>
                <p className="text-gray-900">Ganga Barrage</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Sync Status */}
        <Card className="p-4 rounded-2xl shadow-md border-0 mb-6 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wifi className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-green-900 mb-1">Connection Status</p>
                <p className="text-green-700">Online - All data synced</p>
              </div>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </Card>

        {/* Menu Items */}
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <Card 
              key={index}
              onClick={item.action}
              className="p-4 rounded-2xl shadow-md border-0 cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${
                  item.label === 'Logout' ? 'bg-red-50' : 'bg-blue-50'
                }`}>
                  <item.icon className={`w-5 h-5 ${
                    item.label === 'Logout' ? 'text-red-600' : 'text-[#2196F3]'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className={`mb-1 ${
                    item.label === 'Logout' ? 'text-red-600' : 'text-gray-900'
                  }`}>
                    {item.label}
                  </p>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Version Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-400">FloodIntelli v1.0.2</p>
          <p className="text-gray-400">© 2025 Smart Water Systems</p>
        </div>
      </div>
    </div>
  );
}
