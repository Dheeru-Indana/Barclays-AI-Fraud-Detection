import { motion } from "motion/react";
import { KeyRound, Mail, Phone, User, AlertTriangle } from "lucide-react";
import { GlassPanel } from "../components/glass-panel";

export function CredentialExposure() {
  const exposedData = {
    emails: ["admin@company.com", "user.name@example.org"],
    phones: ["+1-555-0123", "+44-20-1234-5678"],
    accounts: ["admin_user", "system_account"],
    passwords: ["P@ssw0rd123"],
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl text-white mb-2" style={{ fontWeight: 700 }}>
          Credential Exposure Monitor
        </h1>
        <p className="text-gray-400">
          Real-time detection of sensitive data exposure in communications
        </p>
      </motion.div>

      <GlassPanel neonGlow>
        <div className="text-center py-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </motion.div>
          <h2 className="text-3xl text-white mb-2" style={{ fontWeight: 700 }}>
            Data Exposure Risk Level
          </h2>
          <div className="text-6xl text-red-500 mb-4" style={{ fontWeight: 700 }}>
            HIGH
          </div>
          <p className="text-gray-400">
            Multiple sensitive patterns detected in monitored content
          </p>
        </div>
      </GlassPanel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassPanel>
          <div className="flex items-center gap-3 mb-4">
            <Mail className="w-6 h-6 text-red-500" />
            <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
              Email Addresses
            </h2>
          </div>
          <div className="space-y-2">
            {exposedData.emails.map((email) => (
              <div key={email} className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <code className="text-red-400">{email}</code>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="flex items-center gap-3 mb-4">
            <Phone className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
              Phone Numbers
            </h2>
          </div>
          <div className="space-y-2">
            {exposedData.phones.map((phone) => (
              <div key={phone} className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <code className="text-orange-400">{phone}</code>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="flex items-center gap-3 mb-4">
            <User className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
              Account Identifiers
            </h2>
          </div>
          <div className="space-y-2">
            {exposedData.accounts.map((account) => (
              <div key={account} className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                <code className="text-amber-400">{account}</code>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="flex items-center gap-3 mb-4">
            <KeyRound className="w-6 h-6 text-red-500" />
            <h2 className="text-xl text-white" style={{ fontWeight: 600 }}>
              Password-like Strings
            </h2>
          </div>
          <div className="space-y-2">
            {exposedData.passwords.map((pwd) => (
              <div key={pwd} className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <code className="text-red-400">{pwd.replace(/./g, '•')}</code>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
