import {
  BrainCircuit,
  Route,
  Truck,
  Trash2,
  TriangleAlert,
} from "lucide-react";

const insights = [
  {
    title: "Waste Prediction",
    value: "+12%",
    description: "Waste generation expected to increase this weekend.",
    icon: Trash2,
    color: "text-green-700",
  },
  {
    title: "Route Optimization",
    value: "18%",
    description: "AI can reduce travel distance by 18%.",
    icon: Route,
    color: "text-blue-600",
  },
  {
    title: "Fuel Saving",
    value: "₹8,450",
    description: "Estimated savings this month.",
    icon: Truck,
    color: "text-orange-500",
  },
  {
    title: "Anomaly Detection",
    value: "3",
    description: "Unusual collection activities detected.",
    icon: TriangleAlert,
    color: "text-red-500",
  },
];

export default function AIInsights() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800">AI Insights</h1>

        <p className="mt-2 text-slate-500">
          AI-powered recommendations for municipal operations.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {insights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-[#EDF8F0] p-3">
                  <Icon className={item.color} size={24} />
                </div>

                <BrainCircuit size={18} className="text-[#2E7D32]" />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-slate-800">
                {item.title}
              </h2>

              <h1 className="mt-3 text-4xl font-bold text-[#2E7D32]">
                {item.value}
              </h1>

              <p className="mt-3 text-sm text-slate-500">{item.description}</p>

              <button className="mt-6 rounded-xl bg-[#2E7D32] px-4 py-2 text-white hover:bg-[#256B2B]">
                View Analysis
              </button>
            </div>
          );
        })}
      </div>

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold">AI Recommendations</h2>

        <ul className="space-y-4">
          <li className="rounded-xl bg-[#F7FCF8] p-4">
            ✅ Reassign Vehicle TN09 AB 1234 to Ward 15 to reduce travel time.
          </li>

          <li className="rounded-xl bg-[#F7FCF8] p-4">
            ✅ Schedule pickup for Smart Bin BIN-105 within 30 minutes.
          </li>

          <li className="rounded-xl bg-[#F7FCF8] p-4">
            ✅ Add one additional collection team to Ward 8 during weekends.
          </li>
        </ul>
      </div>
    </div>
  );
}
