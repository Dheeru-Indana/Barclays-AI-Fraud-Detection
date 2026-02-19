import { useState } from "react";
import { motion } from "motion/react";
import { Globe, AlertTriangle, Lock, ExternalLink, Scan } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { GlassPanel } from "../components/glass-panel";
import { RiskMeter } from "../components/risk-meter";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";

export function WebsiteIntelligence() {
  const [url, setUrl] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const scanWebsite = () => {
    setIsScanning(true);
    setTimeout(() => {
      setResults({
        score: 28,
        domain: "example-phishing-site.com",
        sslValid: false,
        suspiciousTLD: true,
        hyphenatedDomain: true,
        redirectChains: 2,
        cookieRisk: 45,
        keywordFlags: ["login", "verify", "urgent"],
      });
      setIsScanning(false);
    }, 2000);
  };

  const radarData = results ? [
    { category: "SSL Security", score: results.sslValid ? 90 : 20 },
    { category: "Domain Trust", score: 35 },
    { category: "Cookie Safety", score: 100 - results.cookieRisk },
    { category: "Redirect Safety", score: 70 },
    { category: "Content Trust", score: 50 },
  ] : [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Website Intelligence
        </h1>
        <p className="text-gray-400">
          Advanced domain and website security analysis
        </p>
      </motion.div>

      <GlassPanel neonGlow>
        <div className="space-y-4">
          <label className="text-white text-sm block">
            Enter Website URL
          </label>
          <div className="flex gap-4">
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="flex-1 bg-[#1E293B] border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500"
            />
            <Button
              onClick={scanWebsite}
              disabled={!url || isScanning}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8"
            >
              {isScanning ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <span className="flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  Scan
                </span>
              )}
            </Button>
          </div>
        </div>
      </GlassPanel>

      {results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassPanel>
              <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
                Overall Website Risk
              </h2>
              <div className="flex justify-center">
                <RiskMeter score={results.score} size="md" />
              </div>
            </GlassPanel>

            <GlassPanel>
              <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
                Domain Risk Matrix
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#38BDF8" strokeOpacity={0.3} />
                  <PolarAngleAxis dataKey="category" stroke="#94a3b8" fontSize={12} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#94a3b8" />
                  <Radar
                    name="Risk Score"
                    dataKey="score"
                    stroke="#38BDF8"
                    fill="#38BDF8"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </GlassPanel>
          </div>

          <GlassPanel>
            <h2 className="text-xl text-white mb-6" style={{ fontWeight: 600 }}>
              Security Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#1E293B]/50 rounded-lg border border-red-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <Lock className="w-5 h-5 text-red-500" />
                  <span className="text-white">SSL Certificate</span>
                </div>
                <div className={`text-lg ${results.sslValid ? 'text-green-400' : 'text-red-400'}`}>
                  {results.sslValid ? 'Valid & Secure' : 'Invalid or Missing'}
                </div>
              </div>

              <div className="p-4 bg-[#1E293B]/50 rounded-lg border border-orange-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <Globe className="w-5 h-5 text-orange-500" />
                  <span className="text-white">Domain Structure</span>
                </div>
                <div className="text-lg text-orange-400">
                  {results.hyphenatedDomain ? 'Suspicious Hyphens Detected' : 'Clean Structure'}
                </div>
              </div>

              <div className="p-4 bg-[#1E293B]/50 rounded-lg border border-orange-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  <span className="text-white">TLD Analysis</span>
                </div>
                <div className="text-lg text-orange-400">
                  {results.suspiciousTLD ? 'High-Risk TLD' : 'Standard TLD'}
                </div>
              </div>

              <div className="p-4 bg-[#1E293B]/50 rounded-lg border border-amber-500/30">
                <div className="flex items-center gap-3 mb-2">
                  <ExternalLink className="w-5 h-5 text-amber-500" />
                  <span className="text-white">Redirect Chains</span>
                </div>
                <div className="text-lg text-amber-400">
                  {results.redirectChains} redirect(s) detected
                </div>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel>
            <h2 className="text-xl text-white mb-4" style={{ fontWeight: 600 }}>
              Suspicious Keywords Detected
            </h2>
            <div className="flex flex-wrap gap-2">
              {results.keywordFlags.map((keyword: string) => (
                <span
                  key={keyword}
                  className="px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-red-400"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </GlassPanel>
        </motion.div>
      )}
    </div>
  );
}
