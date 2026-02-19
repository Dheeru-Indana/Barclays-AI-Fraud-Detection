import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Scan, Brain, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { GlassPanel } from "../components/glass-panel";
import { Progress } from "../components/ui/progress";

export function AIContentDetection() {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const analyzeContent = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResults({
        aiProbability: 72,
        humanProbability: 28,
        confidence: 89,
        entropy: 3.2,
        perplexity: 45.8,
        repetitionScore: 68,
        vocabularyDiversity: 42,
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          AI Content Detection
        </h1>
        <p className="text-gray-400">
          Transformer-based entropy analysis for AI-generated content detection
        </p>
      </motion.div>

      <GlassPanel neonGlow>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste content to analyze for AI generation patterns..."
          className="min-h-[200px] bg-[#1E293B] border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500 mb-4"
        />
        <Button
          onClick={analyzeContent}
          disabled={!text || isAnalyzing}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 py-6"
        >
          {isAnalyzing ? (
            <span className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              Running Transformer Analysis...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Scan className="w-5 h-5" />
              Analyze Content
            </span>
          )}
        </Button>
      </GlassPanel>

      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <GlassPanel>
            <h2 className="text-2xl text-white mb-8 text-center" style={{ fontWeight: 600 }}>
              AI Generation Probability
            </h2>
            <div className="flex justify-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative w-64 h-64"
              >
                <svg className="transform -rotate-90" width="256" height="256">
                  <circle
                    cx="128"
                    cy="128"
                    r="110"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="20"
                    fill="none"
                  />
                  <motion.circle
                    cx="128"
                    cy="128"
                    r="110"
                    stroke="#F97316"
                    strokeWidth="20"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: 691 }}
                    animate={{ strokeDashoffset: 691 - (691 * results.aiProbability) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{
                      strokeDasharray: 691,
                      filter: "drop-shadow(0 0 10px #F97316)",
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-6xl text-white mb-2" style={{ fontWeight: 700 }}>
                    {results.aiProbability}%
                  </div>
                  <div className="text-sm text-gray-400">AI Probability</div>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <Sparkles className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <div className="text-3xl text-white mb-2" style={{ fontWeight: 700 }}>
                  {results.aiProbability}%
                </div>
                <div className="text-sm text-gray-400">AI Generated</div>
              </div>
              <div className="text-center p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <Brain className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                <div className="text-3xl text-white mb-2" style={{ fontWeight: 700 }}>
                  {results.humanProbability}%
                </div>
                <div className="text-sm text-gray-400">Human Written</div>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel>
            <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
              Model Confidence & Analysis
            </h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Model Confidence</span>
                  <span className="text-white">{results.confidence}%</span>
                </div>
                <Progress value={results.confidence} className="h-3" />
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-[#1E293B]/50 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Entropy Score</div>
                  <div className="text-2xl text-cyan-400" style={{ fontWeight: 700 }}>
                    {results.entropy}
                  </div>
                </div>
                <div className="p-4 bg-[#1E293B]/50 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Perplexity</div>
                  <div className="text-2xl text-cyan-400" style={{ fontWeight: 700 }}>
                    {results.perplexity}
                  </div>
                </div>
                <div className="p-4 bg-[#1E293B]/50 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Repetition Score</div>
                  <div className="text-2xl text-orange-400" style={{ fontWeight: 700 }}>
                    {results.repetitionScore}%
                  </div>
                </div>
                <div className="p-4 bg-[#1E293B]/50 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Vocabulary Diversity</div>
                  <div className="text-2xl text-amber-400" style={{ fontWeight: 700 }}>
                    {results.vocabularyDiversity}%
                  </div>
                </div>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel>
            <h2 className="text-xl text-white mb-4" style={{ fontWeight: 600 }}>
              Transformer Model Explanation
            </h2>
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <p className="text-gray-300 leading-relaxed">
                The transformer-based analysis detected high repetition patterns and low vocabulary diversity,
                which are characteristic markers of AI-generated content. The entropy score of {results.entropy} 
                indicates predictable word sequences, while the perplexity value suggests lower linguistic 
                complexity than typical human writing.
              </p>
            </div>
          </GlassPanel>

          <GlassPanel>
            <div className="flex items-center gap-4 mb-4">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
              <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
                Biometric AI Detection Module
              </h2>
            </div>
            <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <p className="text-sm text-cyan-400">
                ✓ Multi-model validation complete • GPT pattern detection active • BERT analysis complete
              </p>
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </div>
  );
}
