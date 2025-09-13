import type { Metadata } from "next";
import "./globals.css";
import "./App.css";
import ClientProviders from "./ClientProviders";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "TrafficVision Pro",
  description: "Traffic monitoring and analytics dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ClientProviders>
            {children}
          </ClientProviders>
        </Providers>
      </body>
    </html>
  );
}