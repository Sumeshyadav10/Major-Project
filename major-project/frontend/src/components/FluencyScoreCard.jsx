export default function FluencyScoreCard() {
  return (
    <div className="card grid place-items-center">
      <h3 className="font-semibold mb-4 w-full">Fluency Score</h3>
      <div className="relative h-40 w-40 rounded-full border-8 border-primary/20 grid place-items-center">
        <div
          className="absolute inset-0 rounded-full border-8 border-transparent border-t-primary"
          style={{ transform: "rotate(20deg)" }}
        ></div>
        <div className="text-center">
          <div className="text-4xl font-extrabold text-primary">76</div>
          <div className="text-xs text-slate-500">out of 100</div>
        </div>
      </div>
    </div>
  );
}
