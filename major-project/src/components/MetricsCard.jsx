export default function MetricsCard() {
  const metrics = [
    { label: "Stuttering Rate", value: "14%" },
    { label: "Speaking Rate", value: "92 WPM" },
    { label: "Pauses", value: "Normal" },
    { label: "Prolongations", value: "10%" },
  ];
  return (
    <div className="card">
      <h3 className="font-semibold mb-3">Speech Metrics</h3>
      <ul className="space-y-2">
        {metrics.map((m) => (
          <li
            key={m.label}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
          >
            <span className="text-sm text-slate-600">{m.label}</span>
            <span className="text-sm font-medium text-slate-900">
              {m.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
