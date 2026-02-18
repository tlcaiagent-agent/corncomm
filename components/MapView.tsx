"use client";

import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { countyData } from "@/lib/mockData";
import "leaflet/dist/leaflet.css";

function yieldToColor(y: number): string {
  if (y >= 210) return "#22c55e";
  if (y >= 200) return "#4ade80";
  if (y >= 190) return "#eab308";
  if (y >= 180) return "#f59e0b";
  if (y >= 170) return "#f97316";
  return "#ef4444";
}

function Legend() {
  const items = [
    { color: "#22c55e", label: "210+" },
    { color: "#4ade80", label: "200–210" },
    { color: "#eab308", label: "190–200" },
    { color: "#f59e0b", label: "180–190" },
    { color: "#f97316", label: "170–180" },
    { color: "#ef4444", label: "<170" },
  ];

  return (
    <div className="absolute bottom-6 right-6 z-[1000] bg-stone-900/90 backdrop-blur border border-stone-700 rounded-lg p-3">
      <p className="text-xs font-semibold text-stone-400 mb-2">Yield (bu/ac)</p>
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2 text-xs text-stone-300">
          <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
          {item.label}
        </div>
      ))}
    </div>
  );
}

export default function MapView() {
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[41.5, -93.5]}
        zoom={6}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {countyData.map((c) => (
          <CircleMarker
            key={c.fips}
            center={[c.lat, c.lng]}
            radius={10}
            fillColor={yieldToColor(c.predictedYield)}
            fillOpacity={0.8}
            stroke={true}
            weight={1}
            color="#1c1917"
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold">{c.county}, {c.state}</p>
                <p>Predicted: <strong>{c.predictedYield}</strong> bu/ac</p>
                <p>2023 Actual: {c.actualYield2023} bu/ac</p>
                <p>Historical Avg: {c.historicalAvg} bu/ac</p>
                <p>Confidence: {(c.confidence * 100).toFixed(0)}%</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      <Legend />
    </div>
  );
}
