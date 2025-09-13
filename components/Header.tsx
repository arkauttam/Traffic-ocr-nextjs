"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";

const Header = () => {
  return (
    <header className="h-16 flex items-center justify-between border-b border-border/50 bg-card/30 backdrop-blur-sm px-6">
      {/* Left section: Title + Sidebar toggle */}
      <div className="flex items-center">
        <SidebarTrigger className="mr-4" />
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold text-foreground">TrafficVision Pro</h1>
          <div className="w-2 h-2 bg-success rounded-full pulse-glow" />
        </div>
      </div>

      {/* Right section: Actions */}
      <div className="flex items-center space-x-3">
        {/* Upload button */}
        <input
          type="file"
          accept="video/*"
          className="hidden"
          id="video-upload"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              console.log("Video uploaded:", file.name);
              // Handle upload logic here
            }
          }}
        />
        <label
          htmlFor="video-upload"
          className="inline-flex items-center justify-center gap-2 h-9 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-sm font-medium cursor-pointer transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          Upload Video
        </label>

        {/* Connect Stream button */}
        <button
          onClick={() => {
            console.log("Connect stream clicked");
            const streamUrl = prompt("Enter stream URL:");
            if (streamUrl) {
              console.log("Connecting to stream:", streamUrl);
            }
          }}
          className="inline-flex items-center justify-center gap-2 h-9 px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md text-sm font-medium transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Connect Stream
        </button>
      </div>
    </header>
  );
};

export default Header;
