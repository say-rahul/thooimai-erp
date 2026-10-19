import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

export interface WasteCategoryPoint {
  name: string;
  value: number;
}

const colors = ["#2E7D32", "#43A047", "#66BB6A", "#81C784", "#A5D6A7", "#C8E6C9", "#1B5E20", "#9CCC65"];

export default function WasteTypeChart({ data }: { data: WasteCategoryPoint[] }) {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-[0_8px_24px_rgba(22,101,52,0.08)]">
      <h2 className="mb-1 text-lg font-semibold text-slate-800">Waste Categories</h2>
      <p className="mb-6 text-sm text-slate-500">Distribution from recorded pickup tickets</p>
      {data.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-slate-400">No waste categories recorded yet.</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={data} innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value" nameKey="name">
              {data.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
