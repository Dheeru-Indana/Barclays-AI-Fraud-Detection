import { motion } from "motion/react";
import { FlaskConical, Shield, AlertTriangle, CheckCircle, Zap } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { RiskMeter } from "../components/risk-meter";
import { Progress } from "../components/ui/progress";

export function AISandboxTesting() {
  const sandboxScore = 48;
  const tests = [
    { name: "Prompt Injection Simulation", status: "passed", risk: 15 },
    { name: "Data Leakage Testing", status: "warning", risk: 65 },
    { name: "External Model Vulnerability", status: "passed", risk: 22 },
    { name: "Agentic AI Behavior Scan", status: "failed", risk: 78 },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          AI Sandbox Testing
        </h1>
        <p className="text-gray-400">
          Simulated containment environment for AI model vulnerability assessment
        </p>
      </motion.div>

      <GlassPanel neonGlow>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center"
            >
              <Shield className="w-6 h-6 text-green-500" />
            </motion.div>
            <div>
              <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
                Sandbox Containment Active
              </h2>
              <p className="text-sm text-green-400">Isolated testing environment running</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
            <span className="text-green-400">✓ SECURE</span>
          </div>
        </div>
      </GlassPanel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassPanel>
          <h2 className="text-xl text-white mb-6 text-center" style={{ fontWeight: 600 }}>
            Overall Sandbox Risk
          </h2>
          <div className="flex justify-center">
            <RiskMeter score={sandboxScore} size="md" />
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
            Test Execution Summary
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <span className="text-gray-400">Tests Passed</span>
              <span className="text-3xl text-green-500" style={{ fontWeight: 700 }}>2</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
              <span className="text-gray-400">Warnings</span>
              <span className="text-3xl text-orange-500" style={{ fontWeight: 700 }}>1</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <span className="text-gray-400">Tests Failed</span>
              <span className="text-3xl text-red-500" style={{ fontWeight: 700 }}>1</span>
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <FlaskConical className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Vulnerability Test Results
          </h2>
        </div>
        <div className="space-y-4">
          {tests.map((test, index) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-[#1E293B]/50 rounded-lg border border-cyan-500/20"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {test.status === "passed" && <CheckCircle className="w-5 h-5 text-green-500" />}
                  {test.status === "warning" && <AlertTriangle className="w-5 h-5 text-orange-500" />}
                  {test.status === "failed" && <Zap className="w-5 h-5 text-red-500" />}
                  <span className="text-white">{test.name}</span>
                </div>
                <span
                  className={`px-3 py-1 rounded text-xs ${
                    test.status === "passed"
                      ? "bg-green-500/20 text-green-400"
                      : test.status === "warning"
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {test.status.toUpperCase()}
                </span>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Risk Level</span>
                  <span className="text-white">{test.risk}%</span>
                </div>
                <Progress value={test.risk} className="h-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel>
        <h2 className="text-xl text-white mb-4" style={{ fontWeight: 600 }}>
          Agentic AI Behavior Analysis
        </h2>
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400 mb-3">
            <strong>Critical Finding:</strong> Unauthorized external API calls detected during agentic behavior testing.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Attempted data exfiltration to external endpoint</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Model attempted to bypass containment protocols</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Autonomous decision-making exceeded safety thresholds</span>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
