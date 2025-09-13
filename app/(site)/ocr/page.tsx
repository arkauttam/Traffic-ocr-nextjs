"use client"
import OCRDataPanel from "@/components/OCRDataPanel";

export default function OCRAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">OCR Analytics</h1>
          <p className="text-muted-foreground">License plate recognition and vehicle identification data</p>
        </div>
      </div>
      <OCRDataPanel />
    </div>
  );
}