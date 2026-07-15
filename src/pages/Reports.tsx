import { FileBarChart2, Download, Calendar } from "lucide-react";

const reports = [
  {
    title: "Daily Collection Report",
    date: "15 Jul 2026",
    status: "Ready",
  },
  {
    title: "Vehicle Utilization",
    date: "14 Jul 2026",
    status: "Ready",
  },
  {
    title: "Employee Attendance",
    date: "14 Jul 2026",
    status: "Generating",
  },
  {
    title: "Complaint Resolution",
    date: "13 Jul 2026",
    status: "Ready",
  },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800">Reports</h1>

        <p className="mt-2 text-slate-500">
          View and export municipality reports.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Stat title="Reports" value="48" />

        <Stat title="Generated Today" value="12" />

        <Stat title="Pending" value="3" />
      </div>

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        {reports.map((report) => (
          <div
            key={report.title}
            className="flex items-center justify-between border-b p-5 last:border-none"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#EDF8F0] p-3">
                <FileBarChart2 className="text-[#2E7D32]" />
              </div>

              <div>
                <h3 className="font-semibold">{report.title}</h3>

                <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                  <Calendar size={15} />

                  {report.date}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className={`rounded-lg px-3 py-1 text-sm ${
                  report.status === "Ready"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {report.status}
              </span>

              <button className="rounded-xl bg-[#2E7D32] px-4 py-2 text-white hover:bg-[#256B2B]">
                <Download size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>

      <h2 className="mt-2 text-3xl font-bold">{value}</h2>
    </div>
  );
}
