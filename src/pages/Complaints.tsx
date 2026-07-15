import { AlertTriangle, Search, Plus } from "lucide-react";

const complaints = [
  {
    id: "CMP001",
    ward: "Ward 12",
    issue: "Overflowing Bin",
    priority: "High",
    status: "Open",
  },
  {
    id: "CMP002",
    ward: "Ward 8",
    issue: "Missed Collection",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: "CMP003",
    ward: "Ward 5",
    issue: "Illegal Dumping",
    priority: "Low",
    status: "Resolved",
  },
];

export default function Complaints() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">Complaints</h1>
          <p className="text-slate-500">Manage citizen complaints.</p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-[#2E7D32] px-5 py-3 text-white">
          <Plus size={18} />
          New Complaint
        </button>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] bg-white p-3 shadow-sm">
        <Search size={18} />
        <input
          className="w-full outline-none"
          placeholder="Search complaints..."
        />
      </div>

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr>
              <th className="p-4 text-left">ID</th>
              <th>Ward</th>
              <th>Issue</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((c) => (
              <tr key={c.id} className="border-t hover:bg-[#F9FFFA]">
                <td className="p-4">{c.id}</td>

                <td>{c.ward}</td>

                <td className="flex items-center gap-2 py-4">
                  <AlertTriangle size={18} className="text-orange-500" />
                  {c.issue}
                </td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm ${
                      c.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : c.priority === "Medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {c.priority}
                  </span>
                </td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm ${
                      c.status === "Resolved"
                        ? "bg-green-100 text-green-700"
                        : c.status === "In Progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {c.status}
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
