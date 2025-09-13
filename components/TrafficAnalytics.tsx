"use client";

import { 
  BarChart3, 
  TrendingUp, 
  Car, 
  Clock, 
  MapPin, 
  Activity 
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const TrafficMetrics = () => {
  const metrics = [
    {
      title: "Total Vehicles",
      value: "2,847",
      change: "+12.5%",
      trend: "up",
      icon: Car,
      color: "text-primary",
    },
    {
      title: "Average Speed",
      value: "34.2 mph",
      change: "-2.1%",
      trend: "down",
      icon: TrendingUp,
      color: "text-warning",
    },
    {
      title: "Peak Hour Traffic",
      value: "87%",
      change: "+5.3%",
      trend: "up",
      icon: Clock,
      color: "text-destructive",
    },
    {
      title: "Active Zones",
      value: "24/28",
      change: "0%",
      trend: "stable",
      icon: MapPin,
      color: "text-success",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric, index) => (
        <Card key={index} className="card-glass glow-hover">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
              <Badge
                variant={
                  metric.trend === "up"
                    ? "default"
                    : metric.trend === "down"
                    ? "destructive"
                    : "secondary"
                }
                className={
                  metric.trend === "up"
                    ? "bg-success"
                    : metric.trend === "down"
                    ? "bg-destructive"
                    : "bg-secondary"
                }
              >
                {metric.change}
              </Badge>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
            <p className="text-sm text-muted-foreground">{metric.title}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};

const TrafficFlowChart = () => {
  const hourlyData = [
    { hour: "06:00", vehicles: 45, capacity: 85 },
    { hour: "07:00", vehicles: 78, capacity: 85 },
    { hour: "08:00", vehicles: 92, capacity: 85 },
    { hour: "09:00", vehicles: 67, capacity: 85 },
    { hour: "10:00", vehicles: 54, capacity: 85 },
    { hour: "11:00", vehicles: 61, capacity: 85 },
    { hour: "12:00", vehicles: 73, capacity: 85 },
    { hour: "13:00", vehicles: 69, capacity: 85 },
    { hour: "14:00", vehicles: 58, capacity: 85 },
    { hour: "15:00", vehicles: 71, capacity: 85 },
    { hour: "16:00", vehicles: 89, capacity: 85 }, // fixed typo here
    { hour: "17:00", vehicles: 95, capacity: 85 },
  ];

  return (
    <Card className="card-glass">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Traffic Flow Analysis
            </h3>
          </div>
          <Badge variant="outline" className="text-primary border-primary">
            Real-time
          </Badge>
        </div>

        <div className="space-y-4">
          {hourlyData.map((data, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-medium">{data.hour}</span>
                <span className="text-foreground font-semibold">
                  {data.vehicles}% capacity
                </span>
              </div>
              <div className="relative">
                <Progress value={data.vehicles} className="h-3" />
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent to-primary/20 rounded-full transition-all duration-1000"
                  style={{ width: `${data.vehicles}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

const LocationAnalytics = () => {
  const locations = [
    {
      name: "5th Ave & Broadway",
      vehicles: 124,
      status: "Heavy",
      utilization: 87,
      avgSpeed: 28,
      statusColor: "text-destructive",
    },
    {
      name: "Highway 101 Mile 45",
      vehicles: 89,
      status: "Moderate",
      utilization: 64,
      avgSpeed: 42,
      statusColor: "text-warning",
    },
    {
      name: "Downtown Bridge",
      vehicles: 56,
      status: "Light",
      utilization: 42,
      avgSpeed: 35,
      statusColor: "text-success",
    },
    {
      name: "School Zone - Lincoln",
      vehicles: 23,
      status: "Light",
      utilization: 28,
      avgSpeed: 25,
      statusColor: "text-success",
    },
  ];

  return (
    <Card className="card-glass">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Activity className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Location Analytics
            </h3>
          </div>
        </div>

        <div className="space-y-4">
          {locations.map((location, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-secondary/10 border border-border/20 hover:bg-secondary/20 transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-foreground">{location.name}</h4>
                <Badge
                  variant="outline"
                  className={`${location.statusColor} border-current`}
                >
                  {location.status}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Vehicles</p>
                  <p className="font-semibold text-foreground">{location.vehicles}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Utilization</p>
                  <p className="font-semibold text-foreground">
                    {location.utilization}%
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Avg Speed</p>
                  <p className="font-semibold text-foreground">
                    {location.avgSpeed} mph
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <Progress value={location.utilization} className="h-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

const TrafficAnalytics = () => {
  return (
    <div className="space-y-6">
      <TrafficMetrics />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <TrafficFlowChart />
        <LocationAnalytics />
      </div>
    </div>
  );
};

export default TrafficAnalytics;
