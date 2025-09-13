"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react";

export default function Alerts() {
  const alerts = [
    { 
      id: "ALT-001", 
      type: "critical", 
      title: "Camera Offline", 
      description: "CAM-003 at Downtown Bridge has been offline for 15 minutes",
      timestamp: "2 minutes ago",
      status: "active"
    },
    { 
      id: "ALT-002", 
      type: "warning", 
      title: "High Traffic Volume", 
      description: "Unusual traffic congestion detected at Highway 101",
      timestamp: "5 minutes ago",
      status: "active"
    },
    { 
      id: "ALT-003", 
      type: "info", 
      title: "OCR Processing Delay", 
      description: "License plate processing experiencing minor delays",
      timestamp: "12 minutes ago",
      status: "resolved"
    },
    { 
      id: "ALT-004", 
      type: "critical", 
      title: "System Maintenance", 
      description: "Scheduled maintenance completed successfully",
      timestamp: "1 hour ago",
      status: "resolved"
    },
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical": return <XCircle className="w-5 h-5 text-destructive" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-warning" />;
      case "info": return <CheckCircle className="w-5 h-5 text-info" />;
      default: return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical": return "destructive";
      case "warning": return "secondary";
      case "info": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Alerts</h1>
          <p className="text-muted-foreground">Monitor system notifications and issues</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">Mark All Read</Button>
          <Button className="bg-gradient-primary">Configure Alerts</Button>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card 
            key={alert.id} 
            className="glass p-6 hover:shadow-elegant transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              {getAlertIcon(alert.type)}
              <div className="flex-1">
                {/* Title + Badges */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-foreground">{alert.title}</h3>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getAlertColor(alert.type) as any}>
                      {alert.type.toUpperCase()}
                    </Badge>
                    <Badge variant={alert.status === "active" ? "default" : "secondary"}>
                      {alert.status}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-3">{alert.description}</p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{alert.timestamp}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">Dismiss</Button>
                    {alert.status === "active" && (
                      <Button size="sm" className="bg-gradient-primary">
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
