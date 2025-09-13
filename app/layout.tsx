import type { Metadata } from "next";
import "./globals.css";
import "./App.css";
import ClientProviders from "./ClientProviders";

export const metadata: Metadata = {
  title: "TrafficVision Pro",
  description: "Traffic monitoring and analytics dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}