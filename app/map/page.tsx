"use client";

import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("@/components/MapView"), { ssr: false });

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-100">Yield Map</h1>
        <p className="text-stone-500 mt-1">Predicted corn yield by county — 2024 season</p>
      </div>
      <div className="rounded-xl border border-stone-700/50 overflow-hidden" style={{ height: "calc(100vh - 200px)" }}>
        <MapComponent />
      </div>
    </div>
  );
}
