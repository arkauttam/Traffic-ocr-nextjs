"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database as DatabaseIcon, HardDrive, Upload, Download, RefreshCw } from "lucide-react";

export default function Database() {
  const tables = [
    { name: "traffic_data", records: "2,847,392", size: "1.2 GB", status: "healthy" },
    { name: "ocr_results", records: "892,145", size: "450 MB", status: "healthy" },
    { name: "camera_feeds", records: "24", size: "12 KB", status: "healthy" },
    { name: "system_logs", records: "5,234,891", size: "2.8 GB", status: "warning" },
  ];

  const stats = [
    { label: "Total Records", value: "8.9M", icon: DatabaseIcon },
    { label: "Database Size", value: "4.5 GB", icon: HardDrive },
    { label: "Daily Backups", value: "3", icon: Upload },
    { label: "Uptime", value: "99.9%", icon: RefreshCw },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Database Management</h1>
          <p className="text-muted-foreground">Monitor database health and manage data storage</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button className="bg-gradient-primary">
            <Upload className="w-4 h-4 mr-2" />
            Backup Now
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Tables */}
      <Card className="glass p-6">
        <h3 className="text-xl font-semibold text-foreground mb-6">Database Tables</h3>
        <div className="space-y-4">
          {tables.map((table) => (
            <div
              key={table.name}
              className="flex items-center justify-between p-4 border border-border/30 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <DatabaseIcon className="w-5 h-5 text-primary" />
                <div>
                  <h4 className="font-medium text-foreground">{table.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {table.records} records • {table.size}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant={table.status === "healthy" ? "default" : "secondary"}>
                  {table.status}
                </Badge>
                <Button size="sm" variant="outline">Manage</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
