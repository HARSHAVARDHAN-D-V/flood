import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Camera, MapPin, ArrowLeft, CheckCircle2 } from "lucide-react";

interface ComplaintBoxProps {
  onNavigate: (screen: string) => void;
}

export function ComplaintBox({ onNavigate }: ComplaintBoxProps) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <CheckCircle2 className="w-24 h-24 text-[#4CAF50] mb-6" />
        <h2 className="text-gray-900 text-center mb-2">Thank You!</h2>
        <p className="text-gray-600 text-center mb-8">
          Your report has been received and will be reviewed by our team.
        </p>
        <Button 
          onClick={() => onNavigate('splash')}
          className="bg-[#2196F3] hover:bg-[#1976D2] rounded-2xl px-8"
        >
          Return to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2196F3] text-white p-4 flex items-center">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => onNavigate('splash')}
          className="text-white hover:bg-white/20 mr-2"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h3 className="text-white">Public Complaint Box</h3>
      </div>

      {/* Form */}
      <div className="p-6">
        <Card className="p-6 rounded-2xl shadow-md border-0 mb-6">
          <h3 className="text-gray-900 mb-6">
            Report Water Clogging / Drainage Issue
          </h3>

          <div className="space-y-5">
            {/* Category */}
            <div>
              <Label htmlFor="category" className="text-gray-700 mb-2 block">
                Category
              </Label>
              <Select>
                <SelectTrigger id="category" className="rounded-xl h-12">
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="drainage">Drainage Blockage</SelectItem>
                  <SelectItem value="overflow">Water Overflow</SelectItem>
                  <SelectItem value="erosion">Soil Erosion</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-gray-700 mb-2 block">
                Description
              </Label>
              <Textarea 
                id="description"
                placeholder="Describe the issue in detail..."
                className="rounded-xl min-h-[120px] resize-none"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <Label className="text-gray-700 mb-2 block">
                Attach Photo (Optional)
              </Label>
              <Button 
                variant="outline" 
                className="w-full h-12 rounded-xl border-2 border-dashed"
              >
                <Camera className="w-5 h-5 mr-2" />
                Take or Upload Photo
              </Button>
            </div>

            {/* GPS Location */}
            <Card className="bg-blue-50 border-blue-200 p-4 rounded-xl border">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#2196F3]" />
                <div>
                  <p className="text-blue-900 mb-1">GPS Location Auto-Tagged</p>
                  <p className="text-blue-700">26.4521° N, 82.3314° E</p>
                </div>
              </div>
            </Card>
          </div>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={() => setSubmitted(true)}
          className="w-full bg-[#4CAF50] hover:bg-[#45a049] h-12 rounded-2xl"
        >
          Send Report
        </Button>
      </div>
    </div>
  );
}
