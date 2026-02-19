import { ReactNode } from "react";
import { motion } from "motion/react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  neonGlow?: boolean;
}

export function GlassPanel({ children, className = "", neonGlow = false }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel p-6 ${neonGlow ? "neon-glow" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
