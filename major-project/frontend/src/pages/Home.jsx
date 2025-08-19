import { useState } from "react";
import Hero from "../components/Hero";
import AnalyzeIntro from "../components/AnalyzeIntro";
import RecordCard from "../components/RecordCard";
import UploadCard from "../components/UploadCard";
import TranscriptCard from "../components/TranscriptCard";
import FluencyScoreCard from "../components/FluencyScoreCard";
import ExercisesCard from "../components/ExercisesCard";
import MetricsCard from "../components/MetricsCard";

export default function Home() {
  const [showAnalyzeSection, setShowAnalyzeSection] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyzeClick = () => {
    setIsLoading(true);

    // Show loading for a brief moment, then reveal the section
    setTimeout(() => {
      setShowAnalyzeSection(true);
      setIsLoading(false);

      // Scroll to analyze section after state update
      setTimeout(() => {
        const analyzeSection = document.getElementById("analyze");
        if (analyzeSection) {
          analyzeSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);
    }, 800);
  };

  return (
    <>
      <Hero onAnalyzeClick={handleAnalyzeClick} />

      {/* Loading State */}
      {isLoading && (
        <section className="py-16 px-4 max-w-7xl mx-auto text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-2xl font-bold text-gray-800">
              Initializing Speech Analysis...
            </h2>
            <p className="text-gray-600">
              Setting up your personalized speech analysis tools
            </p>
          </div>
        </section>
      )}

      {/* Analyze Section - appears with animation */}
      {showAnalyzeSection && (
        <div className="animate-fade-in">
          <AnalyzeIntro />
          <section className="py-16 px-4 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <RecordCard />
              <UploadCard />
            </div>
          </section>

          <section className="py-16 px-4 max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center">
              Your Speech Analysis
            </h2>
            <p className="text-gray-500 text-center mt-3 max-w-2xl mx-auto">
              Here&apos;s a detailed breakdown of your speech patterns and
              fluency.
            </p>

            <div className="mt-8 grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <TranscriptCard />
                <ExercisesCard />
              </div>
              <div className="space-y-6">
                <FluencyScoreCard />
                <MetricsCard />
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
