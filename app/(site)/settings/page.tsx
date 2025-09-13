"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon, Bell, Shield, Camera } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6">
      {/* <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground">
            Configure system preferences and security settings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass p-6">
          <div className="flex items-center space-x-3 mb-6">
            <SettingsIcon className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">General</h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="system-name">System Name</Label>
              <Input id="system-name" defaultValue="TrafficVision Pro" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="refresh-rate">Data Refresh Rate (seconds)</Label>
              <Input id="refresh-rate" type="number" defaultValue="5" />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Enable dark theme</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-save Settings</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically save configuration changes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Notifications</h3>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>System Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Critical system notifications
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Camera Offline Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Notify when cameras go offline
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Traffic Anomalies</Label>
                <p className="text-sm text-muted-foreground">
                  Unusual traffic pattern alerts
                </p>
              </div>
              <Switch />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email-notifications">Email for Notifications</Label>
              <Input
                id="email-notifications"
                type="email"
                placeholder="admin@company.com"
              />
            </div>
          </div>
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Security</h3>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Two-Factor Authentication</Label>
                <p className="text-sm text-muted-foreground">
                  Enable 2FA for admin access
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>API Rate Limiting</Label>
                <p className="text-sm text-muted-foreground">
                  Limit API requests per hour
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
              <Input id="session-timeout" type="number" defaultValue="30" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="allowed-ips">Allowed IP Addresses</Label>
              <Textarea
                id="allowed-ips"
                placeholder="192.168.1.0/24"
                className="min-h-[80px]"
              />
            </div>
          </div>
        </Card>

        <Card className="glass p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Camera className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Camera Configuration
            </h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="recording-quality">Recording Quality</Label>
              <Input id="recording-quality" defaultValue="1080p" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="frame-rate">Frame Rate (FPS)</Label>
              <Input id="frame-rate" type="number" defaultValue="30" />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Motion Detection</Label>
                <p className="text-sm text-muted-foreground">
                  Enable automatic motion detection
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Night Vision</Label>
                <p className="text-sm text-muted-foreground">
                  Automatic night vision mode
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>
      </div>

      <Separator />

      <div className="flex justify-end space-x-4">
        <Button variant="outline">Reset to Defaults</Button>
        <Button className="bg-gradient-primary">Save Settings</Button>
      </div> */}
    </div>
  );
}
