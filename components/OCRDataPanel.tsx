"use client";

import { 
  Eye, 
  FileText, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock 
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface OCRDetection {
  id: string;
  timestamp: string;
  cameraId: string;
  plateNumber: string;
  confidence: number;
  vehicleType: string;
  speed: number;
  location: string;
  status: "verified" | "pending" | "flagged";
}

const ocrDetections: OCRDetection[] = [
  {
    id: "OCR-001",
    timestamp: "14:23:45",
    cameraId: "CAM-001",
    plateNumber: "ABC-1234",
    confidence: 98.5,
    vehicleType: "Sedan",
    speed: 35,
    location: "5th Ave & Broadway",
    status: "verified"
  },
  {
    id: "OCR-002",
    timestamp: "14:23:42",
    cameraId: "CAM-002",
    plateNumber: "XYZ-5678",
    confidence: 94.2,
    vehicleType: "SUV",
    speed: 42,
    location: "Highway 101",
    status: "pending"
  },
  {
    id: "OCR-003",
    timestamp: "14:23:38",
    cameraId: "CAM-001",
    plateNumber: "DEF-9012",
    confidence: 89.7,
    vehicleType: "Truck",
    speed: 28,
    location: "5th Ave & Broadway",
    status: "flagged"
  },
  {
    id: "OCR-004",
    timestamp: "14:23:35",
    cameraId: "CAM-003",
    plateNumber: "GHI-3456",
    confidence: 97.1,
    vehicleType: "Motorcycle",
    speed: 38,
    location: "Downtown Bridge",
    status: "verified"
  }
];

const OCRStats = () => {
  const totalDetections = 1247;
  const verifiedCount = 1189;
  const pendingCount = 42;
  const flaggedCount = 16;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card className="card-glass">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-5 h-5 text-primary" />
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <div className="text-2xl font-bold text-foreground">
            {totalDetections.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground">Total Detections</p>
        </div>
      </Card>

      <Card className="card-glass">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <Badge variant="outline" className="text-xs bg-success/20 text-success border-success/30">
              {((1189 / 1247) * 100).toFixed(1)}%
            </Badge>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {verifiedCount.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground">Verified</p>
        </div>
      </Card>

      <Card className="card-glass">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-5 h-5 text-warning" />
            <Badge variant="outline" className="text-xs bg-warning/20 text-warning border-warning/30">
              {pendingCount}
            </Badge>
          </div>
          <div className="text-2xl font-bold text-foreground">{pendingCount}</div>
          <p className="text-sm text-muted-foreground">Pending Review</p>
        </div>
      </Card>

      <Card className="card-glass">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-5 h-5 text-destructive" />
            <Badge variant="outline" className="text-xs bg-destructive/20 text-destructive border-destructive/30">
              {flaggedCount}
            </Badge>
          </div>
          <div className="text-2xl font-bold text-foreground">{flaggedCount}</div>
          <p className="text-sm text-muted-foreground">Flagged</p>
        </div>
      </Card>
    </div>
  );
};




const OCRDetectionsList = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="w-4 h-4 text-success shrink-0" />;
      case "pending":
        return <Clock className="w-4 h-4 text-warning shrink-0" />;
      case "flagged":
        return <AlertCircle className="w-4 h-4 text-destructive shrink-0" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-success hover:bg-success text-white whitespace-nowrap">
            Verified
          </Badge>
        );
      case "pending":
        return (
          <Badge variant="outline" className="text-warning border-warning whitespace-nowrap">
            Pending
          </Badge>
        );
      case "flagged":
        return <Badge variant="destructive">Flagged</Badge>;
    }
  };

  return (
    <Card className="card-glass ">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap- flex-wrap">
            <FileText className="w-6 h-6 text-primary shrink-0" />
            <h3 className="text-lg sm:text-xl font-semibold text-foreground">
              Recent OCR Detections
            </h3>
          </div>
          <Badge variant="outline" className="text-primary border-primary">
            Live Updates
          </Badge>
        </div>

        <div className="space-y-4">
          {ocrDetections.map((detection) => (
            <div
              key={detection.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-lg bg-secondary/20 border border-border/30 hover:bg-secondary/30 transition-colors duration-200"
            >
              {/* Left section */}
              <div className="flex items-start sm:items-center gap-4 w-full sm:w-auto">
                {getStatusIcon(detection.status)}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-base sm:text-lg font-bold text-foreground break-all">
                      {detection.plateNumber}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {detection.cameraId}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-sm text-muted-foreground">
                    <span>{detection.vehicleType}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{detection.speed} mph</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{detection.location}</span>
                  </div>
                </div>
              </div>

              {/* Right section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 w-full sm:w-auto">
                <div className="flex flex-col sm:items-end gap-1 sm:gap-2 flex-1">
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {detection.timestamp}
                  </span>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Progress
                      value={detection.confidence}
                      className="h-2 flex-1 sm:w-24"
                    />
                    <span className="text-xs font-medium text-primary">
                      {detection.confidence}%
                    </span>
                  </div>
                </div>
                <div className="mt-2 sm:mt-0 sm:ml-2">{getStatusBadge(detection.status)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};



const OCRDataPanel = () => {
  return (
    <div className="space-y-6">
      <OCRStats />
      <OCRDetectionsList />
    </div>
  );
};

export default OCRDataPanel;
