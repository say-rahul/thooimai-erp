import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  CartesianGrid,
  YAxis,
} from "recharts";

export interface WasteTrendPoint {
  day: string;
  requests: number;
}

export default function WasteTrendChart({ data }: { data: WasteTrendPoint[] }) {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-[0_8px_24px_rgba(22,101,52,0.08)]">
      <h2 className="mb-1 text-lg font-semibold text-slate-800">Pickup Request Trend</h2>
      <p className="mb-6 text-sm text-slate-500">Requests created over the last 7 days</p>
      {data.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-slate-400">No pickup activity recorded yet.</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="pickupRequests" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E7D32" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#2E7D32" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#EDF7EE" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis allowDecimals={false} width={32} />
            <Tooltip />
            <Area type="monotone" dataKey="requests" name="Pickup requests" stroke="#2E7D32" strokeWidth={3} fill="url(#pickupRequests)" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
