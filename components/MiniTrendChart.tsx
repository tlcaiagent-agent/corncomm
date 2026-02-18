"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { historicalTrends } from "@/lib/mockData";

const COLORS = ["#eab308", "#22c55e", "#3b82f6", "#f97316"];
const STATES = ["Iowa", "Illinois", "Nebraska", "Minnesota"];

export default function MiniTrendChart() {
  // Merge data by year
  const years = historicalTrends[0].data.map((d) => d.year);
  const merged = years.map((year) => {
    const row: Record<string, number> = { year };
    STATES.forEach((state) => {
      const trend = historicalTrends.find((t) => t.state === state);
      const point = trend?.data.find((d) => d.year === year);
      if (point) row[state] = point.yield;
    });
    return row;
  });

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={merged}>
        <XAxis dataKey="year" stroke="#57534e" tick={{ fill: "#78716c", fontSize: 12 }} />
        <YAxis stroke="#57534e" tick={{ fill: "#78716c", fontSize: 12 }} domain={["auto", "auto"]} />
        <Tooltip
          contentStyle={{ background: "#292524", border: "1px solid #44403c", borderRadius: 8 }}
          labelStyle={{ color: "#a8a29e" }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: "#78716c" }} />
        {STATES.map((state, i) => (
          <Line
            key={state}
            type="monotone"
            dataKey={state}
            stroke={COLORS[i]}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
