import { motion } from "motion/react";
import {
  Shield,
  Mail,
  KeyRound,
  ShieldAlert,
  Globe,
  Sparkles,
  Mic,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { RiskMeter } from "../components/risk-meter";
import { ThreatCard } from "../components/threat-card";
import { GlassPanel } from "../components/glass-panel";
import { useNavigate } from "react-router";

export function ExecutiveOverview() {
  const navigate = useNavigate();
  const finalRiskScore = 42;

  const threats = [
    {
      title: "Phishing Risk",
      score: 38,
      icon: Mail,
      trend: [25, 30, 28, 35, 32, 38, 38],
      description: "AI-generated phishing attempts detected with urgency language patterns",
      path: "/dashboard/text-analysis",
    },
    {
      title: "Credential Exposure",
      score: 15,
      icon: KeyRound,
      trend: [10, 12, 15, 13, 14, 15, 15],
      description: "Low risk of credential leakage in monitored communications",
      path: "/dashboard/credential-exposure",
    },
    {
      title: "Prompt Injection",
      score: 65,
      icon: ShieldAlert,
      trend: [50, 55, 58, 62, 63, 64, 65],
      description: "Multiple system override attempts detected in recent analysis",
      path: "/dashboard/prompt-injection",
    },
    {
      title: "Website Risk",
      score: 28,
      icon: Globe,
      trend: [20, 22, 25, 26, 27, 28, 28],
      description: "Suspicious domain structures and SSL irregularities identified",
      path: "/dashboard/website-intelligence",
    },
    {
      title: "AI-Generated Content",
      score: 72,
      icon: Sparkles,
      trend: [60, 65, 68, 70, 71, 72, 72],
      description: "High probability of transformer-generated content detected",
      path: "/dashboard/ai-detection",
    },
    {
      title: "Deepfake Risk",
      score: 55,
      icon: Mic,
      trend: [45, 48, 50, 52, 53, 54, 55],
      description: "MFCC analysis indicates potential voice manipulation",
      path: "/dashboard/deepfake-analysis",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
            Executive Overview
          </h1>
          <p className="text-gray-400">
            Multi-layer AI threat intelligence dashboard
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Last Updated</p>
          <p className="text-white">February 19, 2026 • 14:32 UTC</p>
        </div>
      </motion.div>

      {/* Hero Section - Final Risk Score */}
      <GlassPanel neonGlow className="text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="text-2xl text-white mb-2" style={{ fontWeight: 600 }}>
            Final Risk Score
          </h2>
          <p className="text-gray-400">AI Confidence: 94.7%</p>
        </motion.div>

        <div className="flex justify-center mb-6">
          <RiskMeter score={finalRiskScore} size="lg" />
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl text-cyan-400 mb-1" style={{ fontWeight: 700 }}>
              6
            </div>
            <div className="text-xs text-gray-400">Active Threats</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-green-400 mb-1" style={{ fontWeight: 700 }}>
              94.7%
            </div>
            <div className="text-xs text-gray-400">AI Confidence</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-orange-400 mb-1" style={{ fontWeight: 700 }}>
              MEDIUM
            </div>
            <div className="text-xs text-gray-400">Threat Level</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-6 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg inline-block"
        >
          <p className="text-sm text-green-400">
            ✓ Multi-Model Validation Complete
          </p>
        </motion.div>
      </GlassPanel>

      {/* Threat Breakdown Grid */}
      <div>
        <h2 className="text-2xl text-white mb-6" style={{ fontWeight: 600 }}>
          Threat Breakdown
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {threats.map((threat, index) => (
            <motion.div
              key={threat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ThreatCard
                {...threat}
                onClick={() => navigate(threat.path)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Threat Timeline */}
      <GlassPanel>
        <h2 className="text-2xl text-white mb-6" style={{ fontWeight: 600 }}>
          Threat Analysis Pipeline
        </h2>
        <div className="flex items-center justify-between gap-4">
          {[
            { label: "Input Received", icon: Shield },
            { label: "Pattern Recognition", icon: TrendingUp },
            { label: "Transformer Analysis", icon: Sparkles },
            { label: "Multi-Layer Scoring", icon: AlertTriangle },
            { label: "Final Tier Assignment", icon: Shield },
          ].map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex items-center gap-4 flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex flex-col items-center flex-1"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-3">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs text-center text-gray-400 max-w-[120px]">
                    {step.label}
                  </p>
                </motion.div>
                {index < 4 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                    className="flex-shrink-0"
                  >
                    <ArrowRight className="w-6 h-6 text-cyan-400" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </GlassPanel>

      {/* Global Risk Intelligence Map */}
      <GlassPanel>
        <h2 className="text-2xl text-white mb-6" style={{ fontWeight: 600 }}>
          Global Risk Intelligence
        </h2>
        <div className="relative h-96 bg-[#1E293B]/50 rounded-lg overflow-hidden">
          {/* Map Placeholder with Hotspots */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Simulated hotspots */}
              {[
                { x: "20%", y: "30%", risk: "high" },
                { x: "45%", y: "25%", risk: "medium" },
                { x: "70%", y: "40%", risk: "critical" },
                { x: "30%", y: "60%", risk: "low" },
                { x: "80%", y: "70%", risk: "medium" },
              ].map((spot, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className="absolute"
                  style={{ left: spot.x, top: spot.y }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`w-4 h-4 rounded-full ${
                      spot.risk === "critical"
                        ? "bg-red-500"
                        : spot.risk === "high"
                        ? "bg-orange-500"
                        : spot.risk === "medium"
                        ? "bg-amber-500"
                        : "bg-green-500"
                    }`}
                    style={{
                      boxShadow: `0 0 20px ${
                        spot.risk === "critical"
                          ? "#EF4444"
                          : spot.risk === "high"
                          ? "#F97316"
                          : spot.risk === "medium"
                          ? "#F59E0B"
                          : "#10B981"
                      }`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-4 left-4 glass-panel px-4 py-2">
            <p className="text-sm text-green-400">
              ✓ Global Threat Monitoring Active
            </p>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}