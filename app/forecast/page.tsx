"use client";

import { useState } from "react";
import { states, countiesByState, mockForecast } from "@/lib/mockData";

export default function ForecastPage() {
  const [state, setState] = useState("");
  const [county, setCounty] = useState("");
  const [temp, setTemp] = useState("78");
  const [precip, setPrecip] = useState("14");
  const [result, setResult] = useState<ReturnType<typeof mockForecast> | null>(null);
  const [loading, setLoading] = useState(false);

  const counties = state ? countiesByState[state] || [] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const res = mockForecast(state, county, parseFloat(temp), parseFloat(precip));
      setResult(res);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-stone-100">Yield Forecast</h1>
        <p className="text-stone-500 mt-1">Input a weather scenario to get a yield prediction</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
          <h2 className="text-lg font-semibold text-stone-200 mb-4">Weather Scenario</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-stone-400 mb-1">State</label>
              <select
                value={state}
                onChange={(e) => { setState(e.target.value); setCounty(""); setResult(null); }}
                className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2.5 text-stone-200 focus:outline-none focus:border-corn-500"
                required
              >
                <option value="">Select state...</option>
                {states.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-stone-400 mb-1">County</label>
              <select
                value={county}
                onChange={(e) => { setCounty(e.target.value); setResult(null); }}
                className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2.5 text-stone-200 focus:outline-none focus:border-corn-500"
                required
                disabled={!state}
              >
                <option value="">Select county...</option>
                {counties.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-stone-400 mb-1">Avg Summer Temp (°F)</label>
                <input
                  type="number"
                  value={temp}
                  onChange={(e) => { setTemp(e.target.value); setResult(null); }}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2.5 text-stone-200 focus:outline-none focus:border-corn-500"
                  min="60"
                  max="100"
                  step="0.5"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-stone-400 mb-1">Total Precip (inches)</label>
                <input
                  type="number"
                  value={precip}
                  onChange={(e) => { setPrecip(e.target.value); setResult(null); }}
                  className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2.5 text-stone-200 focus:outline-none focus:border-corn-500"
                  min="2"
                  max="30"
                  step="0.5"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading || !state || !county}
              className="w-full py-3 rounded-lg font-semibold text-sm bg-gradient-to-r from-corn-600 to-corn-500 text-soil-900 hover:from-corn-500 hover:to-corn-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? "Forecasting..." : "🌽 Get Forecast"}
            </button>
          </form>
        </div>

        {/* Result */}
        <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6 flex flex-col items-center justify-center min-h-[300px]">
          {result ? (
            <div className="text-center space-y-4">
              <p className="text-sm text-stone-500 uppercase tracking-wider">Predicted Yield</p>
              <p className="text-6xl font-bold text-corn-400">{result.predictedYield}</p>
              <p className="text-lg text-stone-400">bushels/acre</p>
              <div className="flex gap-6 justify-center mt-4">
                <div className="text-center">
                  <p className="text-2xl font-semibold text-field-400">{(result.confidence * 100).toFixed(0)}%</p>
                  <p className="text-xs text-stone-500">Confidence</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-stone-300 mt-1">{result.comparison}</p>
                  <p className="text-xs text-stone-500">vs Average</p>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-stone-800/50 border border-stone-700/30 text-xs text-stone-500">
                📍 {county}, {state} · {temp}°F avg · {precip}&quot; precip
              </div>
            </div>
          ) : (
            <div className="text-center text-stone-600">
              <p className="text-5xl mb-3">🌽</p>
              <p className="text-lg">Enter a scenario to see the forecast</p>
              <p className="text-sm mt-1">Pick a location and weather conditions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
