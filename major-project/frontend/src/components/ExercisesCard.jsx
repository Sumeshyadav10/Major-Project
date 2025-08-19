export default function ExercisesCard() {
  const items = [
    {
      title: "Breathing Technique",
      desc: "Practice diaphragmatic breathing...",
      color: "border-teal-300 bg-teal-50",
    },
    {
      title: "Gentle Onset",
      desc: "Start words softly with B, G, and T.",
      color: "border-emerald-300 bg-emerald-50",
    },
    {
      title: "Pacing Exercise",
      desc: "Read aloud slower with a metronome.",
      color: "border-indigo-300 bg-indigo-50",
    },
  ];
  return (
    <div className="card">
      <h3 className="font-semibold mb-3">Recommended Exercises</h3>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.title} className={`rounded-xl border p-4 ${it.color}`}>
            <p className="font-medium">{it.title}</p>
            <p className="text-sm text-slate-600 mt-1">{it.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
