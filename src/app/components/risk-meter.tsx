import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface RiskMeterProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function RiskMeter({ score, size = "md", showLabel = true }: RiskMeterProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayScore(score);
    }, 200);
    return () => clearTimeout(timer);
  }, [score]);

  const sizes = {
    sm: { width: 120, strokeWidth: 8, fontSize: "text-xl" },
    md: { width: 200, strokeWidth: 12, fontSize: "text-4xl" },
    lg: { width: 280, strokeWidth: 16, fontSize: "text-6xl" },
  };

  const config = sizes[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (displayScore / 100) * circumference;

  const getRiskColor = (score: number) => {
    if (score < 25) return "#10B981"; // Low - Green
    if (score < 50) return "#F59E0B"; // Medium - Amber
    if (score < 75) return "#F97316"; // High - Orange
    return "#EF4444"; // Critical - Red
  };

  const getRiskTier = (score: number) => {
    if (score < 25) return "LOW RISK";
    if (score < 50) return "MEDIUM RISK";
    if (score < 75) return "HIGH RISK";
    return "CRITICAL RISK";
  };

  const color = getRiskColor(displayScore);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: config.width, height: config.width }}>
        {/* Background Circle */}
        <svg className="transform -rotate-90" width={config.width} height={config.width}>
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={config.strokeWidth}
            fill="none"
          />
          <motion.circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            stroke={color}
            strokeWidth={config.strokeWidth}
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              strokeDasharray: circumference,
              filter: `drop-shadow(0 0 8px ${color}40)`,
            }}
          />
        </svg>

        {/* Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className={`${config.fontSize} text-white`}
            style={{ fontWeight: 700 }}
          >
            {Math.round(displayScore)}
          </motion.div>
          <div className="text-xs text-gray-400 mt-1">/ 100</div>
        </div>
      </div>

      {showLabel && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-4 px-4 py-2 rounded-full text-xs tracking-wider"
          style={{
            backgroundColor: `${color}20`,
            color: color,
            border: `1px solid ${color}40`,
            fontWeight: 600,
          }}
        >
          {getRiskTier(displayScore)}
        </motion.div>
      )}
    </div>
  );
}
