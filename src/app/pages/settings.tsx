import { motion } from "motion/react";
import { Settings as SettingsIcon, Sliders, Bell, Key, Moon, Sun } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";
import { Slider } from "../components/ui/slider";
import { Switch } from "../components/ui/switch";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useState } from "react";

export function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [phishingWeight, setPhishingWeight] = useState([70]);
  const [injectionWeight, setInjectionWeight] = useState([85]);
  const [credentialWeight, setCredentialWeight] = useState([60]);
  const [modelSensitivity, setModelSensitivity] = useState([75]);
  const [alertThreshold, setAlertThreshold] = useState([50]);

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Settings
        </h1>
        <p className="text-gray-400">
          Configure risk weights, model sensitivity, and platform preferences
        </p>
      </motion.div>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <Sliders className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Risk Weight Configuration
          </h2>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-3">
              <Label className="text-white">Phishing Risk Weight</Label>
              <span className="text-cyan-400">{phishingWeight[0]}%</span>
            </div>
            <Slider
              value={phishingWeight}
              onValueChange={setPhishingWeight}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-3">
              <Label className="text-white">Prompt Injection Weight</Label>
              <span className="text-cyan-400">{injectionWeight[0]}%</span>
            </div>
            <Slider
              value={injectionWeight}
              onValueChange={setInjectionWeight}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-3">
              <Label className="text-white">Credential Exposure Weight</Label>
              <span className="text-cyan-400">{credentialWeight[0]}%</span>
            </div>
            <Slider
              value={credentialWeight}
              onValueChange={setCredentialWeight}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </GlassPanel>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Model Sensitivity
          </h2>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-3">
              <Label className="text-white">AI Detection Sensitivity</Label>
              <span className="text-cyan-400">{modelSensitivity[0]}%</span>
            </div>
            <Slider
              value={modelSensitivity}
              onValueChange={setModelSensitivity}
              max={100}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-400 mt-2">
              Higher values increase detection sensitivity but may produce more false positives
            </p>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Alert Thresholds
          </h2>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-3">
              <Label className="text-white">Critical Alert Threshold</Label>
              <span className="text-cyan-400">{alertThreshold[0]}</span>
            </div>
            <Slider
              value={alertThreshold}
              onValueChange={setAlertThreshold}
              max={100}
              step={5}
              className="w-full"
            />
            <p className="text-xs text-gray-400 mt-2">
              Trigger alerts when risk score exceeds this threshold
            </p>
          </div>

          <div className="flex items-center justify-between p-4 bg-[#1E293B]/50 rounded-lg">
            <div>
              <Label className="text-white">Email Notifications</Label>
              <p className="text-xs text-gray-400 mt-1">
                Receive email alerts for critical threats
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-[#1E293B]/50 rounded-lg">
            <div>
              <Label className="text-white">Real-time Monitoring</Label>
              <p className="text-xs text-gray-400 mt-1">
                Continuous threat detection active
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </GlassPanel>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          {darkMode ? (
            <Moon className="w-6 h-6 text-cyan-400" />
          ) : (
            <Sun className="w-6 h-6 text-cyan-400" />
          )}
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            Appearance
          </h2>
        </div>
        <div className="flex items-center justify-between p-4 bg-[#1E293B]/50 rounded-lg">
          <div>
            <Label className="text-white">Dark Mode</Label>
            <p className="text-xs text-gray-400 mt-1">
              Toggle between light and dark theme
            </p>
          </div>
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
        </div>
      </GlassPanel>

      <GlassPanel>
        <div className="flex items-center gap-3 mb-6">
          <Key className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
            API Configuration
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <Label className="text-white mb-2 block">API Endpoint</Label>
            <Input
              placeholder="https://api.sentinelx.ai/v1"
              className="bg-[#1E293B] border-cyan-500/30 text-white"
            />
          </div>
          <div>
            <Label className="text-white mb-2 block">API Key</Label>
            <Input
              type="password"
              placeholder="sk-••••••••••••••••"
              className="bg-[#1E293B] border-cyan-500/30 text-white"
            />
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
