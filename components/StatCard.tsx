interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  trend?: { value: number; label: string };
  accent?: "gold" | "green" | "neutral";
}

export default function StatCard({ title, value, subtitle, icon, trend, accent = "neutral" }: StatCardProps) {
  const accentColors = {
    gold: "border-corn-500/20 bg-corn-500/5",
    green: "border-field-500/20 bg-field-500/5",
    neutral: "border-stone-700/50 bg-stone-800/30",
  };

  return (
    <div className={`rounded-xl border p-5 ${accentColors[accent]} transition-all hover:scale-[1.02]`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold mt-1 text-stone-100">{value}</p>
          {subtitle && <p className="text-xs text-stone-500 mt-1">{subtitle}</p>}
          {trend && (
            <p className={`text-xs mt-2 ${trend.value >= 0 ? "text-field-400" : "text-red-400"}`}>
              {trend.value >= 0 ? "↑" : "↓"} {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}
