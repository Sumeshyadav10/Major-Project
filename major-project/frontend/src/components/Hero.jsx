import { Link } from "react-router-dom";

export default function Hero({ onAnalyzeClick }) {
  const handleAnalyzeClick = () => {
    if (onAnalyzeClick) {
      onAnalyzeClick();
    } else {
      // Fallback for when used without the prop
      const analyzeSection = document.getElementById("analyze");
      if (analyzeSection) {
        analyzeSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 to-blue-800">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-blue-700 opacity-95" />
      <div className="relative z-10 px-4 max-w-7xl mx-auto py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Your Path to{" "}
            <span className="italic font-normal text-blue-200">Fluent</span>
            <br /> Speech Starts Here
          </h1>
          <p className="mt-6 text-white/90 max-w-xl text-lg md:text-xl">
            SpeechFlow uses AI to help you detect, analyze, and manage
            stuttering patterns. Get personalized exercises and track your
            progress.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAnalyzeClick}
              className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-white text-blue-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
            >
              🎙️ Try Speech Analysis
            </button>
            <Link
              to="/about"
              className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
