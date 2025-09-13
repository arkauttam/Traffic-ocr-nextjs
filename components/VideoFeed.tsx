"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useState, useRef } from "react";
import {
  Camera,
  Maximize2,
  Volume2,
  VolumeX,
  MoreVertical,
  Circle,
  Minimize2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image, { StaticImageData } from "next/image";

import trafficCam1 from "/public/assets/traffic-cam-1.jpg";
import trafficCam2 from "/public/assets/traffic-cam-2.jpg";

interface VideoFeedProps {
  id: string;
  title: string;
  location: string;
  status: "online" | "offline" | "warning";
  image?: StaticImageData | null;
  vehicleCount: number;
  lastUpdate: string;
  videoUrl?: string;
}

const VideoFeedCard = ({
  id,
  title,
  location,
  status,
  image,
  vehicleCount,
  lastUpdate,
  videoUrl,
}: VideoFeedProps) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleFullscreen = async () => {
    if (!videoRef.current) return;

    try {
      if (!isFullscreen) {
        if (videoRef.current.requestFullscreen) {
          await videoRef.current.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
      setIsFullscreen(!isFullscreen);
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "online":
        return "status-online";
      case "warning":
        return "status-warning";
      case "offline":
      default:
        return "status-offline";
    }
  };

  return (
    <Card className="video-feed bg-card/50 border-border/30 overflow-hidden group">
      <div className="relative aspect-video bg-muted">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          src={videoUrl}
          poster={image && "src" in image ? image.src : undefined}
        />
        {/* Show fallback image only when no videoUrl */}
        {!videoUrl && image && (
          <Image src={image} alt={title} fill className="object-cover" priority />
        )}

        {/* Overlay Controls */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute top-3 left-3 flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getStatusColor()} pulse-glow`} />
            <Badge
              variant="secondary"
              className="text-xs bg-black/40 text-white border-0"
            >
              LIVE
            </Badge>
          </div>

          <div className="absolute top-3 right-3 flex items-center space-x-2">
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-black/40 border-0 hover:bg-black/60"
              onClick={() => setIsMuted(!isMuted)}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-black/40 border-0 hover:bg-black/60"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 bg-black/40 border-0 hover:bg-black/60"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>

          {/* Recording Indicator */}
          <div className="absolute bottom-3 left-3">
            <div className="flex items-center space-x-2 bg-black/40 rounded-full px-3 py-1">
              <Circle className="w-2 h-2 fill-red-500 text-red-500" />
              <span className="text-xs text-white font-medium">REC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <Badge
            variant={status === "online" ? "default" : "destructive"}
            className={status === "online" ? "bg-success" : ""}
          >
            {status.toUpperCase()}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{location}</p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <span>
              Vehicles:{" "}
              <span className="text-primary font-medium">{vehicleCount}</span>
            </span>
            <span>ID: {id}</span>
          </div>
          <span>{lastUpdate}</span>
        </div>
      </div>
    </Card>
  );
};

const VideoFeedGrid = () => {
  // Grab uploaded videos from Redux
  const uploadedVideos = useSelector((state: RootState) => state.video.videos);

  // Static sample feeds (unchanged)
  const staticFeeds = [
    {
      id: "CAM-001",
      title: "Main Intersection",
      location: "5th Ave & Broadway",
      status: "online" as const,
      image: trafficCam1,
      vehicleCount: 24,
      lastUpdate: "2s ago",
    },
    {
      id: "CAM-002",
      title: "Highway 101",
      location: "Mile Marker 45",
      status: "online" as const,
      image: trafficCam2,
      vehicleCount: 56,
      lastUpdate: "1s ago",
    },
    {
      id: "CAM-003",
      title: "Downtown Bridge",
      location: "Central Bridge Entrance",
      status: "warning" as const,
      image: trafficCam1,
      vehicleCount: 18,
      lastUpdate: "5s ago",
    },
    {
      id: "CAM-004",
      title: "School Zone",
      location: "Lincoln Elementary",
      status: "online" as const,
      image: trafficCam2,
      vehicleCount: 8,
      lastUpdate: "3s ago",
    },
  ];

  const activeCount =
    uploadedVideos.length +
    staticFeeds.filter((f) => f.status === "online").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Camera className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">
            Live Video Feeds
          </h2>
        </div>
        <Badge variant="outline" className="text-primary border-primary">
          {activeCount} Active
        </Badge>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        {/* Render uploaded videos first */}
        {uploadedVideos.map((v) => (
          <VideoFeedCard
            key={v.id}
            id={v.id}
            title={v.name}
            location="Uploaded Video"
            status="online"
            image={null}
            vehicleCount={0}
            lastUpdate="Just now"
            videoUrl={v.url}
          />
        ))}

        {/* Then render static feeds */}
        {staticFeeds.map((feed) => (
          <VideoFeedCard key={feed.id} {...feed} />
        ))}
      </div>
    </div>
  );
};

export default VideoFeedGrid;
