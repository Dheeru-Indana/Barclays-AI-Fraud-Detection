import { motion } from "motion/react";
import { FileBarChart, Download, Calendar, Shield } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { Button } from "../components/ui/button";

export function RiskReports() {
  const reports = [
    {
      id: "RPT-2026-001",
      timestamp: "Feb 19, 2026 14:32 UTC",
      riskScore: 42,
      summary: "Medium risk detected across multiple threat vectors",
      analyst: "AI System",
    },
    {
      id: "RPT-2026-002",
      timestamp: "Feb 18, 2026 09:15 UTC",
      riskScore: 68,
      summary: "High prompt injection activity detected",
      analyst: "AI System",
    },
    {
      id: "RPT-2026-003",
      timestamp: "Feb 17, 2026 16:45 UTC",
      riskScore: 28,
      summary: "Low overall risk, routine monitoring",
      analyst: "AI System",
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Risk Intelligence Reports
        </h1>
        <p className="text-gray-400">
          Comprehensive threat analysis reports with AI validation
        </p>
      </motion.div>

      <div className="space-y-4">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassPanel>
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                    report.riskScore >= 60
                      ? "bg-red-500/20"
                      : report.riskScore >= 40
                      ? "bg-orange-500/20"
                      : "bg-green-500/20"
                  }`}>
                    <FileBarChart className={`w-8 h-8 ${
                      report.riskScore >= 60
                        ? "text-red-500"
                        : report.riskScore >= 40
                        ? "text-orange-500"
                        : "text-green-500"
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-white" style={{ fontWeight: 600 }}>
                        {report.id}
                      </h3>
                      <span className={`px-3 py-1 rounded text-xs ${
                        report.riskScore >= 60
                          ? "bg-red-500/20 text-red-400"
                          : report.riskScore >= 40
                          ? "bg-orange-500/20 text-orange-400"
                          : "bg-green-500/20 text-green-400"
                      }`}>
                        Risk Score: {report.riskScore}
                      </span>
                    </div>
                    
                    <p className="text-gray-300 mb-3">{report.summary}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {report.timestamp}
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        {report.analyst}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                  <Button size="sm" variant="outline" className="border-cyan-500/30 text-cyan-400">
                    <Download className="w-4 h-4 mr-2" />
                    JSON
                  </Button>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-cyan-500/20">
                <div className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded inline-block">
                  <span className="text-sm text-green-400">✓ AI Validation Signature Applied</span>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
