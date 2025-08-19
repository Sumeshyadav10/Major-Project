import { useState, useRef, useEffect } from "react";

export default function RecordCard() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/wav" });
        setAudioBlob(blob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("Unable to access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const playRecording = () => {
    if (audioBlob && audioRef.current) {
      const audioUrl = URL.createObjectURL(audioBlob);
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      setIsPlaying(true);

      audioRef.current.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
    }
  };

  const analyzeRecording = () => {
    if (audioBlob) {
      // Here you would typically send the audio to your analysis API
      alert("Recording sent for analysis! Check the results in the dashboard.");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-2 mb-6">
        <span
          className={`text-xl ${
            isRecording ? "text-red-500 animate-pulse" : "text-primary"
          }`}
        >
          ●
        </span>
        <h3 className="font-semibold text-lg text-gray-800">
          Record Your Speech
        </h3>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative h-48 w-48 rounded-full border-8 border-primary/20 grid place-items-center mb-6">
          <button
            className={`h-28 w-28 rounded-full text-white text-4xl transition-all duration-200 ${
              isRecording
                ? "bg-red-500 hover:bg-red-600 animate-pulse"
                : "bg-primary hover:bg-primary-700"
            }`}
            onClick={isRecording ? stopRecording : startRecording}
          >
            {isRecording ? "⏹️" : "🎤"}
          </button>

          {isRecording && (
            <div className="absolute inset-0 rounded-full border-4 border-red-500 animate-ping"></div>
          )}
        </div>

        {/* Recording Progress */}
        <div className="w-full max-w-xs mb-4">
          <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isRecording ? "bg-red-500" : "bg-primary"
              }`}
              style={{ width: `${Math.min((recordingTime / 60) * 100, 100)}%` }}
            />
          </div>
          <p className="mt-2 text-center text-sm text-gray-600">
            Duration: {formatTime(recordingTime)}
          </p>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-3 w-full">
          {audioBlob && !isRecording && (
            <>
              <button
                onClick={playRecording}
                disabled={isPlaying}
                className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {isPlaying ? "▶️ Playing..." : "▶️ Play"}
              </button>
              <button
                onClick={analyzeRecording}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors"
              >
                📊 Analyze
              </button>
            </>
          )}
        </div>

        <audio ref={audioRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}
