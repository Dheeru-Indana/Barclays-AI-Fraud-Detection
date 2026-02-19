import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  FileText,
  Globe,
  Sparkles,
  KeyRound,
  ShieldAlert,
  Cookie,
  Mic,
  FlaskConical,
  FileBarChart,
  Shield,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

const navItems = [
  { path: "/dashboard", label: "Executive Overview", icon: LayoutDashboard },
  { path: "/dashboard/text-analysis", label: "Text Risk Analysis", icon: FileText },
  { path: "/dashboard/website-intelligence", label: "Website Intelligence", icon: Globe },
  { path: "/dashboard/ai-detection", label: "AI Content Detection", icon: Sparkles },
  { path: "/dashboard/credential-exposure", label: "Credential Exposure Monitor", icon: KeyRound },
  { path: "/dashboard/prompt-injection", label: "Prompt Injection Defense", icon: ShieldAlert },
  { path: "/dashboard/cookie-scanner", label: "Cookie Manipulation Scanner", icon: Cookie },
  { path: "/dashboard/deepfake-analysis", label: "Deepfake Voice Analysis", icon: Mic },
  { path: "/dashboard/sandbox-testing", label: "AI Sandbox Testing", icon: FlaskConical },
  { path: "/dashboard/reports", label: "Risk Intelligence Reports", icon: FileBarChart },
  { path: "/dashboard/compliance", label: "Compliance & Audit", icon: Shield },
  { path: "/dashboard/settings", label: "Settings", icon: SettingsIcon },
];

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Redirect to login if accessed directly
  useEffect(() => {
    // In a real app, you'd check authentication here
  }, []);

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#1E293B]">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
              ],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isSidebarOpen ? 280 : 80,
        }}
        className="fixed left-0 top-0 h-screen glass-panel border-r border-cyan-500/20 z-50"
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo & Toggle */}
          <div className="flex items-center justify-between mb-8">
            {isSidebarOpen ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-white font-bold tracking-tight">SentinelX</h2>
                  <p className="text-xs text-cyan-400">AI Platform</p>
                </div>
              </div>
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-white" />
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-400 hover:text-white"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-cyan-500/30 text-cyan-400"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {isSidebarOpen && (
                      <span className="text-sm whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.label}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-400 hover:text-white hover:bg-white/5"
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Logout</span>}
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        initial={false}
        animate={{
          marginLeft: isSidebarOpen ? 280 : 80,
        }}
        className="min-h-screen p-8"
      >
        <Outlet />
      </motion.main>
    </div>
  );
}