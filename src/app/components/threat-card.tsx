import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface ThreatCardProps {
  title: string;
  score: number;
  icon: LucideIcon;
  trend?: number[];
  description?: string;
  onClick?: () => void;
}

export function ThreatCard({
  title,
  score,
  icon: Icon,
  trend,
  description,
  onClick,
}: ThreatCardProps) {
  const getRiskColor = (score: number) => {
    if (score < 25) return "#10B981";
    if (score < 50) return "#F59E0B";
    if (score < 75) return "#F97316";
    return "#EF4444";
  };

  const getRiskBadge = (score: number) => {
    if (score < 25) return "LOW";
    if (score < 50) return "MEDIUM";
    if (score < 75) return "HIGH";
    return "CRITICAL";
  };

  const color = getRiskColor(score);
  const trendData = trend || [20, 25, 30, 28, 35, 40, score];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={onClick}
      className="glass-panel p-6 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="w-6 h-6" style={{ color }} />
          </div>
          <div>
            <h3 className="text-white text-sm mb-1">{title}</h3>
            <span
              className="text-xs px-2 py-1 rounded"
              style={{
                backgroundColor: `${color}20`,
                color,
                border: `1px solid ${color}40`,
              }}
            >
              {getRiskBadge(score)}
            </span>
          </div>
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl text-white"
          style={{ fontWeight: 700 }}
        >
          {score}
        </motion.div>
      </div>

      {/* Mini Trend Chart */}
      {trend && (
        <div className="h-12 mb-3">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData.map((value, i) => ({ value, index: i }))}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {description && (
        <p className="text-xs text-gray-400 mb-3 line-clamp-2">{description}</p>
      )}

      <motion.button
        whileHover={{ x: 4 }}
        className="text-xs text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1"
      >
        View Details →
      </motion.button>
    </motion.div>
  );
}
