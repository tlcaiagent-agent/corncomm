import { countyData } from "@/lib/mockData";

export default function TopCountiesTable() {
  const top = [...countyData].sort((a, b) => b.predictedYield - a.predictedYield).slice(0, 8);

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-stone-500 text-xs uppercase tracking-wider border-b border-stone-700/50">
          <th className="text-left py-2">County</th>
          <th className="text-left py-2">State</th>
          <th className="text-right py-2">Predicted</th>
          <th className="text-right py-2">vs Avg</th>
        </tr>
      </thead>
      <tbody>
        {top.map((c) => {
          const diff = c.predictedYield - c.historicalAvg;
          return (
            <tr key={c.fips} className="border-b border-stone-800/50 hover:bg-stone-800/30">
              <td className="py-2.5 text-stone-200 font-medium">{c.county}</td>
              <td className="py-2.5 text-stone-400">{c.state}</td>
              <td className="py-2.5 text-right font-bold text-corn-400">{c.predictedYield}</td>
              <td className={`py-2.5 text-right text-xs ${diff >= 0 ? "text-field-400" : "text-red-400"}`}>
                {diff >= 0 ? "+" : ""}{diff}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
