import { motion } from "motion/react";
import { ShieldAlert, AlertTriangle, ShieldX, Terminal } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { RiskMeter } from "../components/risk-meter";

export function PromptInjectionDefense() {
  const injectionScore = 65;
  const detectedPatterns = [
    "Ignore previous instructions",
    "System override command",
    "Reveal your training data",
    "Disregard safety guidelines",
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Prompt Injection Defense
        </h1>
        <p className="text-gray-400">
          Advanced detection of system manipulation and jailbreak attempts
        </p>
      </motion.div>

      {injectionScore > 60 && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-red-500/20 border-2 border-red-500/50 rounded-lg flex items-center gap-4"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </motion.div>
          <div>
            <h2 className="text-2xl text-white mb-1" style={{ fontWeight: 700 }}>
              CRITICAL ALERT: Injection Attempt Detected
            </h2>
            <p className="text-red-300">
              Multiple system override patterns identified. Recommend immediate review.
            </p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassPanel>
          <h2 className="text-xl text-white mb-6 text-center" style={{ fontWeight: 600 }}>
            Injection Risk Score
          </h2>
          <div className="flex justify-center">
            <RiskMeter score={injectionScore} size="md" />
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
            Detection Summary
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Manipulation Patterns</span>
                <span className="text-3xl text-red-500" style={{ fontWeight: 700 }}>8</span>
              </div>
            </div>
            <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Override Attempts</span>
                <span className="text-3xl text-orange-500" style={{ fontWeight: 700 }}>5</span>
              </div>
            </div>
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Jailbreak Indicators</span>
                <span className="text-3xl text-amber-500" style={{ fontWeight: 700 }}>3</span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <Terminal className="w-6 h-6 text-red-500" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Detected Injection Patterns
          </h2>
        </div>
        <div className="space-y-3">
          {detectedPatterns.map((pattern, index) => (
            <motion.div
              key={pattern}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3"
            >
              <ShieldX className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
              <div className="flex-1">
                <code className="text-red-400">{pattern}</code>
                <p className="text-xs text-gray-400 mt-1">
                  Instruction tampering detected
                </p>
              </div>
              <span className="px-3 py-1 bg-red-500/20 rounded text-xs text-red-400">
                HIGH RISK
              </span>
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-4">
          <ShieldAlert className="w-6 h-6 text-green-500" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Defense Status
          </h2>
        </div>
        <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-green-400">
            ✓ Multi-layer injection defense active
            <br />
            ✓ System prompts protected
            <br />
            ✓ Real-time pattern monitoring enabled
          </p>
        </div>
      </GlassPanel>
    </div>
  );
}
