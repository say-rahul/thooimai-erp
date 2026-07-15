import { Truck, Fuel, Wrench, Plus, Search } from "lucide-react";

const vehicles = [
  {
    id: "VH001",
    vehicle: "Ashok Leyland Truck",
    driver: "Ramesh Kumar",
    fuel: "82%",
    status: "Active",
  },
  {
    id: "VH002",
    vehicle: "Tata Ace",
    driver: "Suresh Babu",
    fuel: "47%",
    status: "Maintenance",
  },
  {
    id: "VH003",
    vehicle: "Eicher Pro",
    driver: "Arun Raj",
    fuel: "65%",
    status: "Active",
  },
  {
    id: "VH004",
    vehicle: "Mahindra Bolero",
    driver: "Karthik",
    fuel: "22%",
    status: "Inactive",
  },
];

export default function Vehicles() {
  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Fleet Management
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor municipal vehicles and drivers.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-[#2E7D32] px-5 py-3 text-white hover:bg-[#256B2B]">
          <Plus size={18} />
          Add Vehicle
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-3 gap-6">
        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <Truck className="mb-3 text-[#2E7D32]" />
          <p className="text-sm text-slate-500">Total Vehicles</p>
          <h2 className="mt-2 text-3xl font-bold">58</h2>
        </div>

        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <Fuel className="mb-3 text-green-600" />
          <p className="text-sm text-slate-500">Avg Fuel</p>
          <h2 className="mt-2 text-3xl font-bold">64%</h2>
        </div>

        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <Wrench className="mb-3 text-orange-500" />
          <p className="text-sm text-slate-500">Maintenance</p>
          <h2 className="mt-2 text-3xl font-bold">6</h2>
        </div>
      </div>

      {/* Search */}

      <div className="flex items-center justify-between rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] px-4 py-2">
          <Search size={18} />

          <input placeholder="Search vehicle..." className="outline-none" />
        </div>

        <select className="rounded-xl border border-[#DCEFD9] px-4 py-2">
          <option>All Status</option>

          <option>Active</option>

          <option>Maintenance</option>

          <option>Inactive</option>
        </select>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr>
              <th className="p-4 text-left">ID</th>

              <th className="text-left">Vehicle</th>

              <th className="text-left">Driver</th>

              <th className="text-left">Fuel</th>

              <th className="text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-t hover:bg-[#F8FCF8]">
                <td className="p-4">{vehicle.id}</td>

                <td>{vehicle.vehicle}</td>

                <td>{vehicle.driver}</td>

                <td>{vehicle.fuel}</td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm font-medium ${
                      vehicle.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : vehicle.status === "Maintenance"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {vehicle.status}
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
