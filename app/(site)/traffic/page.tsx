"use client"
import TrafficAnalytics from "@/components/TrafficAnalytics";

export default function TrafficData() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Traffic Data</h1>
          <p className="text-muted-foreground">Comprehensive traffic flow analysis and insights</p>
        </div>
      </div>
      <TrafficAnalytics />
    </div>
  );
}