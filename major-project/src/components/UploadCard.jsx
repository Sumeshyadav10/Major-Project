import { useState, useRef } from "react";

export default function UploadCard() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith("audio/")) {
      setSelectedFile(file);
    } else {
      alert("Please select a valid audio file (MP3, WAV, M4A, etc.)");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleFileSelect(file);
  };

  const selectFile = () => {
    fileInputRef.current?.click();
  };

  const playFile = () => {
    if (selectedFile && audioRef.current) {
      const audioUrl = URL.createObjectURL(selectedFile);
      audioRef.current.src = audioUrl;
      audioRef.current.play();
      setIsPlaying(true);

      audioRef.current.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
    }
  };

  const analyzeFile = async () => {
    if (selectedFile) {
      setIsAnalyzing(true);
      // Simulate analysis process
      setTimeout(() => {
        setIsAnalyzing(false);
        alert(
          "File analyzed successfully! Check the results in the dashboard."
        );
      }, 2000);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-primary text-xl">📁</span>
        <h3 className="font-semibold text-lg text-gray-800">
          Upload Audio File
        </h3>
      </div>

      {/* File Upload Area */}
      <div
        className={`rounded-xl border-2 border-dashed p-6 text-center transition-all ${
          isDragOver
            ? "border-primary bg-primary/5"
            : selectedFile
            ? "border-green-300 bg-green-50"
            : "border-gray-300 hover:border-primary hover:bg-gray-50"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {selectedFile ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center text-green-600 text-3xl">
              🎵
            </div>
            <div>
              <p className="font-medium text-gray-800 truncate">
                {selectedFile.name}
              </p>
              <p className="text-sm text-gray-500">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={playFile}
                disabled={isPlaying}
                className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {isPlaying ? "▶️ Playing..." : "▶️ Preview"}
              </button>
              <button
                onClick={removeFile}
                className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 transition-colors"
              >
                ❌ Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-4xl text-gray-400">📤</div>
            <div>
              <p className="text-gray-600 mb-2">
                Drag and drop your audio file here
              </p>
              <p className="text-sm text-gray-500">or click to select</p>
            </div>
            <button
              onClick={selectFile}
              className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Select File
            </button>
          </div>
        )}
      </div>

      {/* File Status */}
      <p className="mt-4 text-center text-sm text-gray-500">
        {selectedFile ? (
          <span className="text-green-600">✅ Ready for analysis</span>
        ) : (
          "Supported formats: MP3, WAV, M4A, OGG"
        )}
      </p>

      {/* Analyze Button */}
      <button
        onClick={analyzeFile}
        disabled={!selectedFile || isAnalyzing}
        className="w-full mt-4 bg-primary text-white py-3 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isAnalyzing ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Analyzing...
          </span>
        ) : (
          "📊 Analyze File"
        )}
      </button>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* Hidden Audio Element for Preview */}
      <audio ref={audioRef} style={{ display: "none" }} />
    </div>
  );
}
