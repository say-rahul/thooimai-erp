import { Search, Plus, Trash2, Truck, Scale, CircleCheck } from "lucide-react";

const collections = [
  {
    id: "COL001",
    ward: "Ward 12",
    vehicle: "TN09 AB 1234",
    worker: "Ramesh Kumar",
    wasteType: "Organic",
    weight: "2.4 Tons",
    status: "Completed",
  },
  {
    id: "COL002",
    ward: "Ward 8",
    vehicle: "TN10 CD 6789",
    worker: "Suresh Babu",
    wasteType: "Plastic",
    weight: "1.3 Tons",
    status: "In Progress",
  },
  {
    id: "COL003",
    ward: "Ward 15",
    vehicle: "TN11 EF 2025",
    worker: "Arun Raj",
    wasteType: "Mixed",
    weight: "3.1 Tons",
    status: "Pending",
  },
];

export default function Collection() {
  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Waste Collection
          </h1>

          <p className="mt-2 text-slate-500">
            Track daily garbage collection activities.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-[12px] bg-[#2E7D32] px-5 py-3 text-white hover:bg-[#256B2B]">
          <Plus size={18} />
          New Collection
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-4 gap-6">
        <Stat
          icon={<Trash2 className="text-[#2E7D32]" />}
          title="Today's Collection"
          value="245 Tons"
        />

        <Stat
          icon={<Truck className="text-[#2E7D32]" />}
          title="Vehicles Active"
          value="39"
        />

        <Stat
          icon={<Scale className="text-[#2E7D32]" />}
          title="Average Load"
          value="2.1 Tons"
        />

        <Stat
          icon={<CircleCheck className="text-[#2E7D32]" />}
          title="Completed"
          value="82%"
        />
      </div>

      {/* Toolbar */}

      <div className="flex items-center justify-between rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] px-4 py-2">
          <Search size={18} />

          <input placeholder="Search collection..." className="outline-none" />
        </div>

        <select className="rounded-xl border border-[#DCEFD9] px-4 py-2">
          <option>All Waste Types</option>
          <option>Organic</option>
          <option>Plastic</option>
          <option>Mixed</option>
        </select>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr>
              <th className="p-4 text-left">ID</th>

              <th>Ward</th>

              <th>Vehicle</th>

              <th>Worker</th>

              <th>Waste</th>

              <th>Weight</th>

              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {collections.map((item) => (
              <tr key={item.id} className="border-t hover:bg-[#FAFFFB]">
                <td className="p-4">{item.id}</td>

                <td>{item.ward}</td>

                <td>{item.vehicle}</td>

                <td>{item.worker}</td>

                <td>
                  <span className="rounded-lg bg-green-50 px-3 py-1 text-sm text-green-700">
                    {item.wasteType}
                  </span>
                </td>

                <td>{item.weight}</td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm font-medium ${
                      item.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : item.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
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

function Stat({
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
