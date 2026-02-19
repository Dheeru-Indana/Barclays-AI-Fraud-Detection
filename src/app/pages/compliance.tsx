import { motion } from "motion/react";
import { Shield, CheckCircle, Clock, User, FileCheck } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { Progress } from "../components/ui/progress";

export function Compliance() {
  const auditLog = [
    { event: "User Authentication", user: "demo@sentinelx.ai", timestamp: "Feb 19, 2026 14:32" },
    { event: "Text Analysis Executed", user: "demo@sentinelx.ai", timestamp: "Feb 19, 2026 14:35" },
    { event: "Website Scan Completed", user: "demo@sentinelx.ai", timestamp: "Feb 19, 2026 14:38" },
    { event: "Report Exported (PDF)", user: "demo@sentinelx.ai", timestamp: "Feb 19, 2026 14:42" },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Compliance & Audit
        </h1>
        <p className="text-gray-400">
          Regulatory compliance tracking and security event monitoring
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassPanel>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
              98%
            </div>
            <div className="text-gray-400">Data Protection Score</div>
            <Progress value={98} className="mt-4" />
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileCheck className="w-8 h-8 text-green-500" />
            </div>
            <div className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
              100%
            </div>
            <div className="text-gray-400">Regulatory Compliance</div>
            <Progress value={100} className="mt-4" />
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-cyan-500" />
            </div>
            <div className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
              24/7
            </div>
            <div className="text-gray-400">Continuous Monitoring</div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel>
        <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
          Compliance Standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["GDPR", "SOC 2 Type II", "ISO 27001", "HIPAA"].map((standard) => (
            <div
              key={standard}
              className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-white">{standard}</span>
              <span className="ml-auto text-xs text-green-400">COMPLIANT</span>
            </div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel>
        <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
          Audit Log Timeline
        </h2>
        <div className="space-y-4">
          {auditLog.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4 p-4 bg-[#1E293B]/50 rounded-lg"
            >
              <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
              </div>
              <div className="flex-1">
                <div className="text-white mb-1">{log.event}</div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {log.user}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {log.timestamp}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      <GlassPanel>
        <h2 className="text-xl text-white mb-4" style={{ fontWeight: 600 }}>
          Security Event History
        </h2>
        <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-green-400">
            ✓ No security incidents detected in the last 30 days
            <br />
            ✓ All authentication attempts logged
            <br />
            ✓ Data access patterns monitored continuously
          </p>
        </div>
      </GlassPanel>
    </div>
  );
}
