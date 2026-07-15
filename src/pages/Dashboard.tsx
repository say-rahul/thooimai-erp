import { Trash2, Truck, Users, AlertTriangle } from "lucide-react";

import KpiCard from "../components/dashboard/KpiCard";
import WasteTrendChart from "../components/dashboard/WasteTrendChart";
import WasteTypeChart from "../components/dashboard/WasteTypeChart";

export default function Dashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800">
          Municipal Operations
        </h1>

        <p className="mt-2 text-slate-500">
          Welcome back. Here's today's overview.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-3">
          <KpiCard
            title="Waste Collected"
            value="245 Tons"
            change="+18%"
            icon={Trash2}
            color="#2E7D32"
          />
        </div>

        <div className="col-span-3">
          <KpiCard
            title="Active Vehicles"
            value="58"
            change="+4%"
            icon={Truck}
            color="#43A047"
          />
        </div>

        <div className="col-span-3">
          <KpiCard
            title="Workers On Duty"
            value="142"
            change="+9%"
            icon={Users}
            color="#66BB6A"
          />
        </div>

        <div className="col-span-3">
          <KpiCard
            title="Pending Complaints"
            value="14"
            change="-11%"
            icon={AlertTriangle}
            color="#FB8C00"
          />
        </div>
      </div>

      {/* Charts */}
      <div className="mt-8 grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <WasteTrendChart />
        </div>

        <div className="col-span-4">
          <WasteTypeChart />
        </div>
      </div>
    </div>
  );
}
