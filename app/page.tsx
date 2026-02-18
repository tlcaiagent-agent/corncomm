import StatCard from "@/components/StatCard";
import { stateData, countyData, modelMetrics } from "@/lib/mockData";
import TopCountiesTable from "@/components/TopCountiesTable";
import MiniTrendChart from "@/components/MiniTrendChart";

export default function DashboardPage() {
  const avgYield = Math.round(stateData.reduce((s, d) => s + d.avgYield, 0) / stateData.length);
  const totalAcres = stateData.reduce((s, d) => s + d.totalAcres, 0);
  const topCounty = countyData.reduce((best, c) => (c.predictedYield > best.predictedYield ? c : best), countyData[0]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-stone-100">Dashboard</h1>
        <p className="text-stone-500 mt-1">2024 Season Overview — 11 Midwest States</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Avg Predicted Yield"
          value={`${avgYield} bu/ac`}
          icon="🌽"
          accent="gold"
          trend={{ value: 3.2, label: "vs 2023" }}
        />
        <StatCard
          title="Top County"
          value={`${topCounty.predictedYield} bu/ac`}
          subtitle={`${topCounty.county}, ${topCounty.state}`}
          icon="🏆"
          accent="green"
        />
        <StatCard
          title="Model R²"
          value={modelMetrics.r2.toFixed(3)}
          subtitle={`RMSE: ${modelMetrics.rmse} bu/ac`}
          icon="🎯"
          accent="neutral"
        />
        <StatCard
          title="Coverage"
          value={`${(totalAcres / 1e6).toFixed(1)}M ac`}
          subtitle={`${stateData.length} states, ${countyData.length} counties`}
          icon="📐"
          accent="neutral"
        />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
          <h2 className="text-lg font-semibold text-stone-200 mb-4">Top Performing Counties</h2>
          <TopCountiesTable />
        </div>
        <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
          <h2 className="text-lg font-semibold text-stone-200 mb-4">Regional Yield Trend</h2>
          <MiniTrendChart />
        </div>
      </div>

      {/* State overview */}
      <div className="rounded-xl border border-stone-700/50 bg-stone-800/20 p-6">
        <h2 className="text-lg font-semibold text-stone-200 mb-4">State Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {stateData.map((s) => (
            <div key={s.abbr} className="flex items-center justify-between p-3 rounded-lg bg-stone-800/40 border border-stone-700/30">
              <div>
                <p className="font-medium text-stone-200">{s.state}</p>
                <p className="text-xs text-stone-500">{(s.totalAcres / 1e6).toFixed(1)}M acres</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-corn-400">{s.avgYield}</p>
                <p className="text-xs text-stone-500">bu/ac</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
