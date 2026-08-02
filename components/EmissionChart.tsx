"use client";



interface ChartProps {
  materialEmission: number;
  transportEmission: number;
  totalEmission: number;
}

export default function EmissionChart({
  materialEmission,
  transportEmission,
  totalEmission,
}: ChartProps) {
  const materialPct = totalEmission > 0 ? (materialEmission / totalEmission) * 100 : 0;
  const transportPct = totalEmission > 0 ? (transportEmission / totalEmission) * 100 : 0;

  return (
    <div className="w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/40 p-6 shadow-xl">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
        Emission Breakdown
      </h3>

      {/* Visual Bar Indicator */}
      <div className="w-full h-5 rounded-full bg-slate-100 dark:bg-slate-800 flex overflow-hidden mb-6">
        <div 
          className="bg-blue-500 h-full transition-all duration-500" 
          style={{ width: `${materialPct}%` }}
        />
        <div 
          className="bg-green-500 h-full transition-all duration-500" 
          style={{ width: `${transportPct}%` }}
        />
      </div>

      {/* Rows */}
      <div className="space-y-4">
        {/* Material Row */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Packaging Material</span>
          </div>
          <div className="text-right">
            <span className="font-bold text-slate-900 dark:text-white">{materialPct.toFixed(1)}%</span>
            <p className="text-xs text-slate-500">{materialEmission.toFixed(3)} kg CO₂e</p>
          </div>
        </div>

        {/* Transport Row */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="font-medium text-slate-700 dark:text-slate-300">Logistics & Transport</span>
          </div>
          <div className="text-right">
            <span className="font-bold text-slate-900 dark:text-white">{transportPct.toFixed(1)}%</span>
            <p className="text-xs text-slate-500">{transportEmission.toFixed(3)} kg CO₂e</p>
          </div>
        </div>
      </div>

      {/* Total Wrapper */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Footprint</span>
        <span className="text-xl font-black text-green-600 dark:text-green-400">
          {totalEmission.toFixed(3)} kg CO₂e
        </span>
      </div>
    </div>
  );
}