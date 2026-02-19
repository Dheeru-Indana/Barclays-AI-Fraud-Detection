import { motion } from "motion/react";
import { Cookie, AlertCircle, CheckCircle } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { RiskMeter } from "../components/risk-meter";

export function CookieManipulation() {
  const cookieRisk = 32;
  const cookies = [
    { name: "session_token", risk: "High", issue: "Expiry mismatch detected", color: "red" },
    { name: "auth_id", risk: "Medium", issue: "Suspicious flag pattern", color: "orange" },
    { name: "user_pref", risk: "Low", issue: "None", color: "green" },
    { name: "tracking_id", risk: "Medium", issue: "Session token irregularity", color: "amber" },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Cookie Manipulation Scanner
        </h1>
        <p className="text-gray-400">
          Detection of suspicious cookie flags and session tampering
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassPanel>
          <h2 className="text-xl text-white mb-6 text-center" style={{ fontWeight: 600 }}>
            Cookie Risk Meter
          </h2>
          <div className="flex justify-center">
            <RiskMeter score={cookieRisk} size="md" />
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
            Detection Summary
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-[#1E293B]/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Suspicious Flags</div>
              <div className="text-3xl text-orange-500" style={{ fontWeight: 700 }}>2</div>
            </div>
            <div className="p-4 bg-[#1E293B]/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Session Irregularities</div>
              <div className="text-3xl text-red-500" style={{ fontWeight: 700 }}>1</div>
            </div>
            <div className="p-4 bg-[#1E293B]/50 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">Expiry Mismatches</div>
              <div className="text-3xl text-amber-500" style={{ fontWeight: 700 }}>1</div>
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <Cookie className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Cookie Analysis
          </h2>
        </div>
        <div className="space-y-3">
          {cookies.map((cookie, index) => (
            <motion.div
              key={cookie.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 bg-${cookie.color}-500/10 border border-${cookie.color}-500/30 rounded-lg`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {cookie.risk === "Low" ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertCircle className={`w-5 h-5 text-${cookie.color}-500`} />
                  )}
                  <code className="text-white">{cookie.name}</code>
                </div>
                <span
                  className={`px-3 py-1 bg-${cookie.color}-500/20 rounded text-xs text-${cookie.color}-400`}
                >
                  {cookie.risk} Risk
                </span>
              </div>
              <p className="text-sm text-gray-400 ml-8">
                {cookie.issue}
              </p>
            </motion.div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}
