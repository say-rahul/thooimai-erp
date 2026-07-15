import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", waste: 180 },
  { day: "Tue", waste: 220 },
  { day: "Wed", waste: 210 },
  { day: "Thu", waste: 260 },
  { day: "Fri", waste: 245 },
  { day: "Sat", waste: 300 },
  { day: "Sun", waste: 285 },
];

export default function WasteTrendChart() {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-[0_8px_24px_rgba(22,101,52,0.08)]">
      <h2 className="mb-6 text-lg font-semibold text-slate-800">
        Waste Collection Trend
      </h2>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="waste" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#2E7D32" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#EDF7EE" vertical={false} />

          <XAxis dataKey="day" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="waste"
            stroke="#2E7D32"
            strokeWidth={3}
            fill="url(#waste)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
