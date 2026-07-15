import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Organic", value: 42 },
  { name: "Plastic", value: 23 },
  { name: "Paper", value: 18 },
  { name: "Metal", value: 10 },
  { name: "Glass", value: 7 },
];

const colors = ["#2E7D32", "#43A047", "#66BB6A", "#81C784", "#A5D6A7"];

export default function WasteTypeChart() {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-[0_8px_24px_rgba(22,101,52,0.08)]">
      <h2 className="mb-6 text-lg font-semibold text-slate-800">
        Waste Categories
      </h2>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={65}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index]} />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
