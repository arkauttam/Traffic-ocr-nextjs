"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Camera, Settings, Plus } from "lucide-react";

export default function Locations() {
  const locations = [
    { id: "LOC-001", name: "5th Ave & Broadway", cameras: 3, status: "active", address: "New York, NY 10001" },
    { id: "LOC-002", name: "Highway 101", cameras: 5, status: "active", address: "Mile Marker 45, CA" },
    { id: "LOC-003", name: "Central Bridge", cameras: 2, status: "maintenance", address: "Downtown District" },
    { id: "LOC-004", name: "Lincoln Elementary", cameras: 1, status: "active", address: "School Zone, NY" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Monitoring Locations</h1>
          <p className="text-muted-foreground">
            Manage camera locations and deployment sites
          </p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Location
        </Button>
      </div>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((location) => (
          <Card
            key={location.id}
            className="glass p-6 hover:shadow-elegant transition-all duration-300"
          >
            {/* Top Section */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{location.name}</h3>
                  <p className="text-sm text-muted-foreground">{location.id}</p>
                </div>
              </div>
              <Badge
                variant={location.status === "active" ? "default" : "secondary"}
              >
                {location.status}
              </Badge>
            </div>

            {/* Address */}
            <p className="text-sm text-muted-foreground mb-4">
              {location.address}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-primary" />
                <span className="text-sm text-foreground">
                  {location.cameras} cameras
                </span>
              </div>
              <Button size="sm" variant="outline">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
