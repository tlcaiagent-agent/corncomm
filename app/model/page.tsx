"use client";

import { modelMetrics, featureImportance } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function ModelPage() {
  const metrics = [
    { label: "R² Score", value: modelMetrics.r2.toFixed(3), desc: "Variance explained", good: true },
    { label: "RMSE", value: `${modelMetrics.rmse} bu/ac`, desc: "Root mean squared error", good: false },
    { label: "MAE", value: `${modelMetrics.mae} bu/ac`, desc: "Mean absolute error", good: false },
    { label: "MAPE", value: `${modelMetrics.mape}%`, desc: "Mean absolute % error", good: false },
  ];

  const trainInfo = [
    { label: "Training Samples", value: modelMetrics.trainSize.toLocaleString() },
    { label: "Test Samples", value: modelMetrics.testSize.toLocaleString() },
    { label: "Features", value: modelMetrics.features },
    { label: "Last Trained", value: modelMetrics.lastTrained },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-100">Model Info</h1>
        <p className="text-stone-500 mt-1">XGBoost ensemble — performance metrics and feature analysis</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-5">
            <p className="text-xs text-stone-500 uppercase tracking-wider">{m.label}</p>
            <p className="text-2xl font-bold text-stone-100 mt-1">{m.value}</p>
            <p className="text-xs text-stone-500 mt-1">{m.desc}</p>
          </div>
        ))}
      </div>

      {/* Feature Importance Chart */}
      <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
        <h2 className="text-lg font-semibold text-stone-200 mb-4">Feature Importance</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={featureImportance} layout="vertical" margin={{ left: 140 }}>
            <XAxis type="number" stroke="#57534e" tick={{ fill: "#78716c", fontSize: 12 }} />
            <YAxis
              type="category"
              dataKey="feature"
              stroke="#57534e"
              tick={{ fill: "#a8a29e", fontSize: 12 }}
              width={135}
            />
            <Tooltip
              contentStyle={{ background: "#292524", border: "1px solid #44403c", borderRadius: 8 }}
              formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, "Importance"]}
            />
            <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
              {featureImportance.map((_, i) => (
                <Cell key={i} fill={i < 3 ? "#eab308" : i < 6 ? "#22c55e" : "#57534e"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Training info */}
      <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
        <h2 className="text-lg font-semibold text-stone-200 mb-4">Training Details</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trainInfo.map((t) => (
            <div key={t.label}>
              <p className="text-xs text-stone-500 uppercase tracking-wider">{t.label}</p>
              <p className="text-lg font-semibold text-stone-200 mt-1">{t.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 rounded-lg bg-stone-900/50 border border-stone-700/30">
          <h3 className="text-sm font-semibold text-stone-300 mb-2">Model Architecture</h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Ensemble of XGBoost regressors with county-level random effects. Features include PRISM climate data
            (temperature, precipitation, GDD), SSURGO soil properties, USDA planting progress, and lagged yield history.
            Trained on USDA-NASS county-level yield data from 2000–2023. Hyperparameters tuned via Bayesian optimization
            with 5-fold spatial cross-validation.
          </p>
        </div>
      </div>
    </div>
  );
}
