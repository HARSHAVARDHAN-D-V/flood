import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CheckCircle2, MapPin, Clock, Gauge, ArrowLeft, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface UploadConfirmationProps {
  onNavigate: (screen: string) => void;
}

export function UploadConfirmation({ onNavigate }: UploadConfirmationProps) {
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
        <h3 className="text-white">Upload Status</h3>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col items-center">
        {/* Success Icon */}
        <div className="mb-6 mt-8">
          <CheckCircle2 className="w-24 h-24 text-[#4CAF50]" strokeWidth={1.5} />
        </div>

        {/* Success Message */}
        <h2 className="text-gray-900 text-center mb-2">
          Reading Uploaded Successfully!
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Your data has been synced to the central database
        </p>

        {/* Reading Details Card */}
        <Card className="w-full p-4 rounded-2xl shadow-md border-0 mb-6">
          <div className="flex gap-4">
            {/* Thumbnail */}
            <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1679311563186-8f82903730fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9vZCUyMG1vbml0b3JpbmclMjB3YXRlciUyMGxldmVsfGVufDF8fHx8MTc2MDQ0MDgxOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Reading"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-[#2196F3]" />
                <div>
                  <p className="text-gray-500">Water Level</p>
                  <p className="text-gray-900">4.35 m</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#2196F3]" />
                <div>
                  <p className="text-gray-500">Location</p>
                  <p className="text-gray-900">26.45N, 82.33E</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2196F3]" />
                <div>
                  <p className="text-gray-500">Timestamp</p>
                  <p className="text-gray-900">11:32 AM, 13 Oct 2025</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <Button 
            onClick={() => onNavigate('dashboard')}
            className="w-full bg-[#2196F3] hover:bg-[#1976D2] h-12 rounded-2xl"
          >
            <BarChart3 className="w-5 h-5 mr-2" />
            View on Dashboard
          </Button>
          <Button 
            onClick={() => onNavigate('capture')}
            variant="outline"
            className="w-full h-12 rounded-2xl border-2"
          >
            Take Another Reading
          </Button>
        </div>
      </div>
    </div>
  );
}
