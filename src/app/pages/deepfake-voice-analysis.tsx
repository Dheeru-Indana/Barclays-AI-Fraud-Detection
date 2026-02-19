import { useState } from "react";
import { motion } from "motion/react";
import { Mic, Upload, AudioWaveform } from "lucide-react";
import { Button } from "../components/ui/button";
import { GlassPanel } from "../components/glass-panel";
import { Progress } from "../components/ui/progress";

export function DeepfakeVoiceAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResults({
        deepfakeProbability: 55,
        confidence: 87,
        mfccScore: 0.62,
        spectralAnalysis: "Anomalies detected in frequency patterns",
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Deepfake Voice Analysis
        </h1>
        <p className="text-gray-400">
          MFCC-based biometric detection for voice manipulation
        </p>
      </motion.div>

      <GlassPanel neonGlow>
        <div className="text-center py-12">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 cursor-pointer"
            onClick={handleUpload}
          >
            <Upload className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-2xl text-white mb-2" style={{ fontWeight: 600 }}>
            Upload Audio File
          </h2>
          <p className="text-gray-400 mb-6">
            Supports MP3, WAV, M4A formats
          </p>
          <Button
            onClick={handleUpload}
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
                Analyzing Audio...
              </span>
            ) : (
              "Select Audio File"
            )}
          </Button>
        </div>
      </GlassPanel>

      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <GlassPanel>
            <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
              Audio Waveform Visualization
            </h2>
            <div className="h-32 bg-[#1E293B]/50 rounded-lg flex items-center justify-center overflow-hidden">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-gradient-to-t from-purple-600 to-pink-600 mx-0.5"
                  initial={{ height: 0 }}
                  animate={{
                    height: [
                      Math.random() * 80 + 20,
                      Math.random() * 80 + 20,
                      Math.random() * 80 + 20,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.02,
                  }}
                />
              ))}
            </div>
          </GlassPanel>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassPanel>
              <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
                Deepfake Detection
              </h2>
              <div className="text-center mb-6">
                <div className="text-6xl text-orange-500 mb-2" style={{ fontWeight: 700 }}>
                  {results.deepfakeProbability}%
                </div>
                <div className="text-gray-400">Deepfake Probability</div>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-gray-400">Detection Confidence</span>
                    <span className="text-white">{results.confidence}%</span>
                  </div>
                  <Progress value={results.confidence} className="h-3" />
                </div>
              </div>
            </GlassPanel>

            <GlassPanel>
              <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
                MFCC Spectrogram
              </h2>
              <div className="h-48 bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg p-4">
                <div className="grid grid-cols-12 gap-1 h-full">
                  {[...Array(60)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-sm"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: Math.random() * 0.8 + 0.2 }}
                      transition={{ duration: 0.5, delay: i * 0.01 }}
                    />
                  ))}
                </div>
              </div>
            </GlassPanel>
          </div>

          <GlassPanel>
            <div className="flex items-center gap-3 mb-4">
              <AudioWaveform className="w-6 h-6 text-cyan-400" />
              <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
                Biometric AI Detection Module
              </h2>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-[#1E293B]/50 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">MFCC Analysis Score</div>
                <div className="text-2xl text-purple-400" style={{ fontWeight: 700 }}>
                  {results.mfccScore}
                </div>
              </div>
              <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Spectral Analysis</div>
                <p className="text-orange-400">{results.spectralAnalysis}</p>
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </div>
  );
}