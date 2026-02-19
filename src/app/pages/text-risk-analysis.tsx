import { useState } from "react";
import { motion } from "motion/react";
import {
  FileText,
  AlertTriangle,
  ShieldAlert,
  KeyRound,
  Globe,
  Sparkles,
  Download,
  Share2,
  Scan,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { GlassPanel } from "../components/glass-panel";
import { RiskMeter } from "../components/risk-meter";
import { Progress } from "../components/ui/progress";

export function TextRiskAnalysis() {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const analyzeText = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResults({
        finalScore: 38,
        phishing: {
          score: 42,
          urgencyDetected: true,
          credentialRequest: false,
          suspiciousCTA: true,
        },
        credentialExposure: {
          score: 15,
          emails: ["contact@example.com"],
          phones: [],
          patterns: 1,
        },
        promptInjection: {
          score: 8,
          injectionDetected: false,
          overrideCommands: 0,
          jailbreakIndicators: 0,
        },
        aiGenerated: {
          probability: 72,
          confidence: 0.89,
          entropy: "High repetition patterns detected",
        },
        websiteRisk: {
          score: 28,
          domainFlags: 2,
          suspiciousTLD: false,
          sslValid: true,
          cookieRisk: "Low",
        },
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
          Text Risk Analysis
        </h1>
        <p className="text-gray-400">
          Multi-layer analysis of text content for phishing, injection, and AI-generated threats
        </p>
      </motion.div>

      {/* Input Panel */}
      <GlassPanel neonGlow>
        <div className="space-y-4">
          <div>
            <label className="text-white mb-2 block text-sm">
              Paste Text or Email Content
            </label>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text content to analyze for threats..."
              className="min-h-[200px] bg-[#1E293B] border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-white mb-2 block text-sm">
              Optional: URL Reference
            </label>
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="bg-[#1E293B] border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500"
            />
          </div>

          <Button
            onClick={analyzeText}
            disabled={!text || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6"
          >
            {isAnalyzing ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
                Analyzing with AI Models...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Scan className="w-5 h-5" />
                Analyze Text
              </span>
            )}
          </Button>
        </div>
      </GlassPanel>

      {/* Results */}
      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Final Risk Summary */}
          <GlassPanel>
            <div className="text-center">
              <h2 className="text-2xl text-white mb-6" style={{ fontWeight: 600 }}>
                Final Risk Assessment
              </h2>
              <div className="flex justify-center mb-6">
                <RiskMeter score={results.finalScore} size="md" />
              </div>
              <div className="flex gap-4 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export PDF
                </Button>
                <Button variant="outline" className="border-cyan-500/30 text-cyan-400">
                  <Download className="w-4 h-4 mr-2" />
                  Export JSON
                </Button>
                <Button variant="outline" className="border-cyan-500/30 text-cyan-400">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Report
                </Button>
              </div>
            </div>
          </GlassPanel>

          {/* Phishing Analysis */}
          <GlassPanel>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-orange-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                  Phishing Analysis
                </h3>
                <div className="text-3xl text-orange-500 mb-4" style={{ fontWeight: 700 }}>
                  {results.phishing.score}/100
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-[#1E293B]/50 rounded-lg">
                <span className="text-gray-400">Urgency Language Detected</span>
                <span className={results.phishing.urgencyDetected ? "text-red-400" : "text-green-400"}>
                  {results.phishing.urgencyDetected ? "YES" : "NO"}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-[#1E293B]/50 rounded-lg">
                <span className="text-gray-400">Credential Request Pattern</span>
                <span className={results.phishing.credentialRequest ? "text-red-400" : "text-green-400"}>
                  {results.phishing.credentialRequest ? "YES" : "NO"}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-[#1E293B]/50 rounded-lg">
                <span className="text-gray-400">Suspicious Call-to-Action</span>
                <span className={results.phishing.suspiciousCTA ? "text-orange-400" : "text-green-400"}>
                  {results.phishing.suspiciousCTA ? "DETECTED" : "NONE"}
                </span>
              </div>
            </div>
          </GlassPanel>

          {/* Credential Exposure */}
          <GlassPanel>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <KeyRound className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                  Credential Exposure
                </h3>
                <div className="text-3xl text-green-500 mb-4" style={{ fontWeight: 700 }}>
                  {results.credentialExposure.score}/100
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400 mb-2">Emails Detected</p>
                <div className="flex flex-wrap gap-2">
                  {results.credentialExposure.emails.map((email: string) => (
                    <span key={email} className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded text-red-400 text-sm">
                      {email}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-3 bg-[#1E293B]/50 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Sensitive Patterns Found</span>
                  <span className="text-white">{results.credentialExposure.patterns}</span>
                </div>
                <Progress value={results.credentialExposure.patterns * 10} className="h-2" />
              </div>
            </div>
          </GlassPanel>

          {/* Prompt Injection */}
          <GlassPanel>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                  Prompt Injection Detection
                </h3>
                <div className="text-3xl text-green-500 mb-4" style={{ fontWeight: 700 }}>
                  {results.promptInjection.score}/100
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-[#1E293B]/50 rounded-lg">
                <div className="text-2xl text-white mb-1" style={{ fontWeight: 700 }}>
                  {results.promptInjection.overrideCommands}
                </div>
                <div className="text-xs text-gray-400">Override Commands</div>
              </div>
              <div className="text-center p-4 bg-[#1E293B]/50 rounded-lg">
                <div className="text-2xl text-white mb-1" style={{ fontWeight: 700 }}>
                  {results.promptInjection.jailbreakIndicators}
                </div>
                <div className="text-xs text-gray-400">Jailbreak Indicators</div>
              </div>
              <div className="text-center p-4 bg-[#1E293B]/50 rounded-lg">
                <div className="text-2xl text-green-400 mb-1" style={{ fontWeight: 700 }}>
                  SAFE
                </div>
                <div className="text-xs text-gray-400">Status</div>
              </div>
            </div>
          </GlassPanel>

          {/* AI Generated Probability */}
          <GlassPanel>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-orange-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                  AI-Generated Content Probability
                </h3>
                <div className="text-3xl text-orange-500 mb-4" style={{ fontWeight: 700 }}>
                  {results.aiGenerated.probability}%
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">AI Probability</span>
                  <span className="text-white">{results.aiGenerated.probability}%</span>
                </div>
                <Progress value={results.aiGenerated.probability} className="h-3" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Model Confidence</span>
                  <span className="text-white">{(results.aiGenerated.confidence * 100).toFixed(1)}%</span>
                </div>
                <Progress value={results.aiGenerated.confidence * 100} className="h-3" />
              </div>
              <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-400">
                  <strong>Entropy Analysis:</strong> {results.aiGenerated.entropy}
                </p>
              </div>
            </div>
          </GlassPanel>

          {/* Website Risk */}
          <GlassPanel>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-amber-500/20 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-amber-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white mb-2" style={{ fontWeight: 600 }}>
                  Website Risk Analysis
                </h3>
                <div className="text-3xl text-amber-500 mb-4" style={{ fontWeight: 700 }}>
                  {results.websiteRisk.score}/100
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-[#1E293B]/50 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Domain Flags</div>
                <div className="text-xl text-white" style={{ fontWeight: 600 }}>
                  {results.websiteRisk.domainFlags}
                </div>
              </div>
              <div className="p-3 bg-[#1E293B]/50 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">SSL Status</div>
                <div className={`text-xl ${results.websiteRisk.sslValid ? 'text-green-400' : 'text-red-400'}`} style={{ fontWeight: 600 }}>
                  {results.websiteRisk.sslValid ? 'Valid' : 'Invalid'}
                </div>
              </div>
              <div className="p-3 bg-[#1E293B]/50 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Cookie Risk</div>
                <div className="text-xl text-green-400" style={{ fontWeight: 600 }}>
                  {results.websiteRisk.cookieRisk}
                </div>
              </div>
              <div className="p-3 bg-[#1E293B]/50 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Suspicious TLD</div>
                <div className={`text-xl ${results.websiteRisk.suspiciousTLD ? 'text-red-400' : 'text-green-400'}`} style={{ fontWeight: 600 }}>
                  {results.websiteRisk.suspiciousTLD ? 'Yes' : 'No'}
                </div>
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </div>
  );
}
