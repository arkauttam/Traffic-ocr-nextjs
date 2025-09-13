"use client";

import { BarChart3, Camera, Eye, Activity, AlertTriangle, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import VideoFeedGrid from "@/components/VideoFeed";
import OCRDataPanel from "@/components/OCRDataPanel";
import TrafficAnalytics from "@/components/TrafficAnalytics";

const SystemStatus = () => {
  const systemStats = [
    {
      label: "System Status",
      value: "Online",
      status: "success",
      icon: Zap,
      description: "All systems operational",
    },
    {
      label: "Active Cameras",
      value: "28/30",
      status: "success",
      icon: Camera,
      description: "2 cameras offline",
    },
    {
      label: "OCR Accuracy",
      value: "98.7%",
      status: "success",
      icon: Eye,
      description: "Above target threshold",
    },
    {
      label: "Active Alerts",
      value: "3",
      status: "warning",
      icon: AlertTriangle,
      description: "Requires attention",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      {systemStats.map((stat, index) => (
        <Card key={index} className="card-glass glow-hover">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <stat.icon
                className={`w-5 h-5 ${
                  stat.status === "success"
                    ? "text-success"
                    : stat.status === "warning"
                    ? "text-warning"
                    : "text-destructive"
                }`}
              />
              <Badge
                variant={
                  stat.status === "success"
                    ? "default"
                    : stat.status === "warning"
                    ? "secondary"
                    : "destructive"
                }
                className={stat.status === "success" ? "bg-success" : ""}
              >
                {stat.status.toUpperCase()}
              </Badge>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Traffic Monitoring Dashboard
          </h1>
          <p className="text-muted-foreground">
            Real-time traffic analysis and vehicle recognition system
          </p>
        </div>
        <Badge
          variant="outline"
          className="text-primary border-primary bg-primary/10 px-4 py-2 flex items-center"
        >
          <Activity className="w-4 h-4 mr-2" />
          Live Monitoring
        </Badge>
      </div>

      {/* System Status */}
      <SystemStatus />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 gap-8">
        {/* Video Feeds - Takes 2 columns */}
        <div className="lg:col-span-2">
          <VideoFeedGrid />
        </div>

        {/* OCR Data Panel - Takes 1 column */}
        <div>
          <OCRDataPanel />
        </div>
      </div>

      {/* Traffic Analytics */}
      <TrafficAnalytics />
    </div>
  );
}
