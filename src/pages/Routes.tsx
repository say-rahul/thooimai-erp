import {
  MapPinned,
  Route as RouteIcon,
  Truck,
  Clock,
  Plus,
  Search,
} from "lucide-react";

const routes = [
  {
    id: "RT-001",
    area: "Ward 12",
    driver: "Ramesh Kumar",
    vehicle: "Ashok Leyland",
    progress: 82,
    status: "In Progress",
  },
  {
    id: "RT-002",
    area: "Ward 8",
    driver: "Suresh Babu",
    vehicle: "Tata Ace",
    progress: 100,
    status: "Completed",
  },
  {
    id: "RT-003",
    area: "Ward 15",
    driver: "Arun Raj",
    vehicle: "Eicher Pro",
    progress: 45,
    status: "Delayed",
  },
];

export default function Routes() {
  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Route Management
          </h1>

          <p className="mt-2 text-slate-500">
            Assign and monitor garbage collection routes.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-[12px] bg-[#2E7D32] px-5 py-3 text-white hover:bg-[#256B2B]">
          <Plus size={18} />
          Create Route
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-4 gap-6">
        <Card
          icon={<RouteIcon className="text-green-700" />}
          title="Routes"
          value="48"
        />

        <Card
          icon={<Truck className="text-green-700" />}
          title="Vehicles Running"
          value="39"
        />

        <Card
          icon={<Clock className="text-green-700" />}
          title="Pending"
          value="6"
        />

        <Card
          icon={<MapPinned className="text-green-700" />}
          title="Completed"
          value="42"
        />
      </div>

      {/* Search */}

      <div className="flex items-center justify-between rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] px-4 py-2">
          <Search size={18} />

          <input placeholder="Search route..." className="outline-none" />
        </div>

        <select className="rounded-xl border border-[#DCEFD9] px-4 py-2">
          <option>All Routes</option>
          <option>Completed</option>
          <option>In Progress</option>
          <option>Delayed</option>
        </select>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr>
              <th className="p-4 text-left">Route</th>

              <th className="text-left">Area</th>

              <th className="text-left">Driver</th>

              <th className="text-left">Vehicle</th>

              <th className="text-left">Progress</th>

              <th className="text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {routes.map((route) => (
              <tr key={route.id} className="border-t hover:bg-[#F8FCF8]">
                <td className="p-4">{route.id}</td>

                <td>{route.area}</td>

                <td>{route.driver}</td>

                <td>{route.vehicle}</td>

                <td>
                  <div className="w-36">
                    <div className="h-2 rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-[#2E7D32]"
                        style={{ width: `${route.progress}%` }}
                      />
                    </div>

                    <p className="mt-1 text-xs text-slate-500">
                      {route.progress}%
                    </p>
                  </div>
                </td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm font-medium ${
                      route.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : route.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {route.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Card({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
      <div className="mb-4">{icon}</div>

      <p className="text-sm text-slate-500">{title}</p>

      <h2 className="mt-2 text-3xl font-bold">{value}</h2>
    </div>
  );
}
