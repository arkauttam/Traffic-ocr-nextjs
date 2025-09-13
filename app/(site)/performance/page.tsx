"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Zap, Cpu, MemoryStick, Network, HardDrive } from "lucide-react";

export default function Performance() {
  const metrics = [
    { name: "CPU Usage", value: 45, unit: "%", status: "good", icon: Cpu },
    { name: "Memory", value: 68, unit: "%", status: "warning", icon: MemoryStick },
    { name: "Network", value: 23, unit: "%", status: "good", icon: Network },
    { name: "Storage", value: 78, unit: "%", status: "warning", icon: HardDrive },
  ];

  const services = [
    { name: "Video Processing", status: "running", uptime: "99.8%", response: "12ms" },
    { name: "OCR Engine", status: "running", uptime: "99.9%", response: "8ms" },
    { name: "Database", status: "running", uptime: "100%", response: "3ms" },
    { name: "API Gateway", status: "running", uptime: "99.7%", response: "15ms" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Performance</h1>
          <p className="text-muted-foreground">
            Monitor system resources and service health
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">Generate Report</Button>
          <Button className="bg-gradient-primary">
            <Zap className="w-4 h-4 mr-2" />
            Optimize
          </Button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <Card key={metric.name} className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <metric.icon className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{metric.name}</span>
              </div>
              <Badge variant={metric.status === "good" ? "default" : "secondary"}>
                {metric.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-foreground">
                  {metric.value}
                  {metric.unit}
                </span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </div>
          </Card>
        ))}
      </div>

      {/* Services */}
      <Card className="glass p-6">
        <h3 className="text-xl font-semibold text-foreground mb-6">Service Status</h3>
        <div className="space-y-4">
          {services.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between p-4 border border-border/30 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-success rounded-full pulse-glow" />
                <div>
                  <h4 className="font-medium text-foreground">{service.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    Response: {service.response}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    Uptime: {service.uptime}
                  </p>
                  <p className="text-xs text-muted-foreground">{service.status}</p>
                </div>
                <Badge variant="default">Running</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
