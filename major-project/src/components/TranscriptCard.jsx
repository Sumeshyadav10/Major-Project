export default function TranscriptionCard() {
  return (
    <div className="card">
      <h3 className="font-semibold mb-3">Speech Transcription</h3>
      <p className="leading-7">
        I was thinking about{" "}
        <mark className="bg-yellow-100 px-1 rounded">g-g-going</mark> to the
        store...
      </p>
      <div className="flex items-center gap-6 text-xs text-slate-500 mt-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-pink-400"></span> stuttering
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-yellow-300"></span>{" "}
          prolongations
        </div>
      </div>
    </div>
  );
}
