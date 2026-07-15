import { motion } from "framer-motion";
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface Props {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color: string;
  positive?: boolean;
}

export default function KpiCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  positive = true,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="
        relative
        overflow-hidden
        rounded-[14px]
        border
        border-[#DCEFD9]
        bg-white
        p-6
        shadow-[0_8px_24px_rgba(22,101,52,0.08)]
      "
    >
      {/* Soft clay highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/90" />

      <div className="flex items-start justify-between">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-[12px] shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}dd)`,
          }}
        >
          <Icon className="text-white" size={24} />
        </div>

        <div
          className={`flex items-center gap-1 rounded-[10px] px-2.5 py-1 text-xs font-semibold ${
            positive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}

          {change}
        </div>
      </div>

      <p className="mt-6 text-sm font-medium tracking-wide text-slate-500">
        {title}
      </p>

      <motion.h2
        key={value}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-2 text-[34px] font-bold tracking-tight text-slate-800"
      >
        {value}
      </motion.h2>

      <div
        className="absolute bottom-0 left-0 h-1 w-full opacity-15"
        style={{
          background: `linear-gradient(90deg, ${color}, transparent)`,
        }}
      />
    </motion.div>
  );
}
