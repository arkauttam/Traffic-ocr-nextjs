"use client";

import VideoFeedGrid from "@/components/VideoFeed";

export default function LiveFeeds() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Live Video Feeds</h1>
          <p className="text-muted-foreground">Monitor real-time traffic cameras across all locations</p>
        </div>
      </div>
      <VideoFeedGrid />
    </div>
  );
}