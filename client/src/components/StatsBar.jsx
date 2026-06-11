export default function StatsBar({ stats }) {
  const items = [
    { label: "Total",       value: stats?.total || 0,       color: "text-white" },
    { label: "Todo",        value: stats?.todo || 0,        color: "text-gray-400" },
    { label: "In Progress", value: stats?.in_progress || 0, color: "text-sky-400" },
    { label: "Done",        value: stats?.done || 0,        color: "text-green-400" },
  ];

  const pct = stats?.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-6">
          {items.map((item) => (
            <div key={item.label} className="text-center">
              <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-white">{pct}%</p>
          <p className="text-xs text-gray-500">Complete</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sky-500 to-green-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
