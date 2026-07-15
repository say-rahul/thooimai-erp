import { Search, Plus, Users, UserCheck, UserX } from "lucide-react";

const employees = [
  {
    id: "EMP001",
    name: "Ramesh Kumar",
    role: "Driver",
    ward: "Ward 12",
    status: "Active",
  },
  {
    id: "EMP002",
    name: "Suresh Babu",
    role: "Collector",
    ward: "Ward 8",
    status: "On Leave",
  },
  {
    id: "EMP003",
    name: "Priya Devi",
    role: "Supervisor",
    ward: "Ward 3",
    status: "Active",
  },
  {
    id: "EMP004",
    name: "Arun Raj",
    role: "Collector",
    ward: "Ward 15",
    status: "Inactive",
  },
];

export default function Employees() {
  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">Employees</h1>

          <p className="mt-2 text-slate-500">
            Manage municipal workers and supervisors.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-[#2E7D32] px-5 py-3 font-medium text-white transition hover:bg-[#256B2B]">
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* KPI */}

      <div className="grid grid-cols-3 gap-6">
        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <Users className="mb-3 text-[#2E7D32]" />
          <p className="text-sm text-slate-500">Total Employees</p>
          <h2 className="mt-2 text-3xl font-bold">142</h2>
        </div>

        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <UserCheck className="mb-3 text-green-600" />
          <p className="text-sm text-slate-500">On Duty</p>
          <h2 className="mt-2 text-3xl font-bold">131</h2>
        </div>

        <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
          <UserX className="mb-3 text-orange-500" />
          <p className="text-sm text-slate-500">On Leave</p>
          <h2 className="mt-2 text-3xl font-bold">11</h2>
        </div>
      </div>

      {/* Search */}

      <div className="flex items-center justify-between rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-[#E5EFE7] px-4 py-2">
          <Search size={18} />

          <input placeholder="Search employees..." className="outline-none" />
        </div>

        <select className="rounded-xl border border-[#DCEFD9] px-4 py-2">
          <option>All Departments</option>
          <option>Drivers</option>
          <option>Collectors</option>
          <option>Supervisors</option>
        </select>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr className="text-left">
              <th className="p-4">Employee ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Ward</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="border-t hover:bg-[#FAFFFB]">
                <td className="p-4">{employee.id}</td>

                <td>{employee.name}</td>

                <td>{employee.role}</td>

                <td>{employee.ward}</td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm font-medium ${
                      employee.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : employee.status === "On Leave"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {employee.status}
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
