"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { historicalTrends, states } from "@/lib/mockData";

const COLORS = ["#eab308", "#22c55e", "#3b82f6", "#f97316", "#a855f7", "#ec4899", "#06b6d4", "#84cc16", "#f43f5e", "#8b5cf6", "#14b8a6"];

export default function TrendsPage() {
  const [selected, setSelected] = useState<string[]>(["Iowa", "Illinois", "Nebraska"]);

  const toggle = (state: string) => {
    setSelected((prev) =>
      prev.includes(state) ? prev.filter((s) => s !== state) : [...prev, state]
    );
  };

  const years = historicalTrends[0].data.map((d) => d.year);
  const merged = years.map((year) => {
    const row: Record<string, number> = { year };
    selected.forEach((state) => {
      const trend = historicalTrends.find((t) => t.state === state);
      const point = trend?.data.find((d) => d.year === year);
      if (point) row[state] = point.yield;
    });
    return row;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-100">Historical Trends</h1>
        <p className="text-stone-500 mt-1">Corn yield trends 2014–2024 by state</p>
      </div>

      {/* State toggles */}
      <div className="flex flex-wrap gap-2">
        {states.map((state, i) => (
          <button
            key={state}
            onClick={() => toggle(state)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              selected.includes(state)
                ? "border-corn-500/50 text-stone-100"
                : "border-stone-700 text-stone-500 hover:text-stone-300"
            }`}
            style={selected.includes(state) ? { background: COLORS[i] + "20", borderColor: COLORS[i] + "60" } : {}}
          >
            {state}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
        <ResponsiveContainer width="100%" height={500}>
          <LineChart data={merged}>
            <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
            <XAxis dataKey="year" stroke="#57534e" tick={{ fill: "#78716c", fontSize: 12 }} />
            <YAxis stroke="#57534e" tick={{ fill: "#78716c", fontSize: 12 }} domain={["auto", "auto"]} />
            <Tooltip
              contentStyle={{ background: "#292524", border: "1px solid #44403c", borderRadius: 8 }}
              labelStyle={{ color: "#a8a29e" }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {selected.map((state) => {
              const i = states.indexOf(state);
              return (
                <Line
                  key={state}
                  type="monotone"
                  dataKey={state}
                  stroke={COLORS[i]}
                  strokeWidth={2.5}
                  dot={{ fill: COLORS[i], r: 3 }}
                  activeDot={{ r: 5 }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
