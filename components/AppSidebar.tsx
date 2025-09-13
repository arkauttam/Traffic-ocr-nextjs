"use client";

import { 
  BarChart3, 
  Camera, 
  Settings, 
  Activity, 
  MapPin, 
  AlertTriangle,
  Eye,
  Database,
  Zap
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import Logo from "./Logo";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: BarChart3 },
  { title: "Live Feeds", url: "/feeds", icon: Camera },
  { title: "OCR Analytics", url: "/ocr", icon: Eye },
  { title: "Traffic Data", url: "/traffic", icon: Activity },
  { title: "Locations", url: "/locations", icon: MapPin },
  { title: "Alerts", url: "/alerts", icon: AlertTriangle },
];

const systemItems = [
  { title: "Database", url: "/database", icon: Database },
  { title: "Performance", url: "/performance", icon: Zap },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const pathname = usePathname();
  const isCollapsed = state === "collapsed";

  const isActive = (path: string) => pathname === path;

  const getNavCls = (active: boolean) =>
    active
      ? "bg-primary/20 text-primary border-r-2 border-primary font-medium"
      : "hover:bg-secondary/50 text-muted-foreground hover:text-foreground";

  return (
    <Sidebar
      className={`${isCollapsed ? "w-24" : "w-64"} glass border-r border-border/50 transition-all duration-300`}
      collapsible="icon"
    >
      <SidebarContent className={`${isCollapsed ? "p-0" : "p-4"}`}>
        {/* Logo Section */}
        <div className="mb-8 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-transparent flex items-center justify-center">
            <Logo/>
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="text-lg font-bold text-foreground">TrafficVision</h2>
              <p className="text-xs text-muted-foreground">Pro Dashboard</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-primary mb-3">
            MONITORING
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className={`${getNavCls(isActive(item.url))} 
                        rounded-lg p-3 transition-all duration-200 flex items-center space-x-3`}
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && <span className="font-medium">{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* System Section */}
        <SidebarGroup className="mt-8">
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground mb-3">
            SYSTEM
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {systemItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className={`${getNavCls(isActive(item.url))} 
                        rounded-lg p-3 transition-all duration-200 flex items-center space-x-3`}
                    >
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && <span className="font-medium">{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
