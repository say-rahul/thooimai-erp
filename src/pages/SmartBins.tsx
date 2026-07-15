import { BatteryFull, Flame, Thermometer, Trash2, Search } from "lucide-react";

const bins = [
  {
    id: "BIN-101",
    ward: "Ward 12",
    fill: 92,
    battery: "96%",
    temp: "31°C",
    status: "Full",
  },
  {
    id: "BIN-102",
    ward: "Ward 8",
    fill: 58,
    battery: "82%",
    temp: "29°C",
    status: "Normal",
  },
  {
    id: "BIN-103",
    ward: "Ward 4",
    fill: 73,
    battery: "71%",
    temp: "33°C",
    status: "Almost Full",
  },
  {
    id: "BIN-104",
    ward: "Ward 15",
    fill: 41,
    battery: "88%",
    temp: "28°C",
    status: "Normal",
  },
  {
    id: "BIN-105",
    ward: "Ward 10",
    fill: 99,
    battery: "63%",
    temp: "37°C",
    status: "Full",
  },
  {
    id: "BIN-106",
    ward: "Ward 18",
    fill: 81,
    battery: "90%",
    temp: "32°C",
    status: "Almost Full",
  },
];

export default function SmartBins() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Smart Bin Monitoring
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor IoT-enabled garbage bins across the city.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] px-4 py-2">
          <Search size={18} />
          <input placeholder="Search Bin..." className="outline-none" />
        </div>

        <select className="rounded-xl border border-[#DCEFD9] px-4 py-2">
          <option>All Wards</option>
          <option>Ward 1-10</option>
          <option>Ward 11-20</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {bins.map((bin) => (
          <div
            key={bin.id}
            className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">{bin.id}</h2>

                <p className="text-sm text-slate-500">{bin.ward}</p>
              </div>

              <Trash2 className="text-[#2E7D32]" size={26} />
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm">
                <span>Fill Level</span>

                <span>{bin.fill}%</span>
              </div>

              <div className="mt-2 h-3 rounded-full bg-gray-200">
                <div
                  className={`h-3 rounded-full ${
                    bin.fill > 90
                      ? "bg-red-500"
                      : bin.fill > 70
                        ? "bg-yellow-500"
                        : "bg-green-600"
                  }`}
                  style={{
                    width: `${bin.fill}%`,
                  }}
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F7FCF8] p-3">
                <BatteryFull className="mb-2 text-green-600" size={18} />

                <p className="text-xs text-slate-500">Battery</p>

                <h4 className="font-semibold">{bin.battery}</h4>
              </div>

              <div className="rounded-xl bg-[#F7FCF8] p-3">
                <Thermometer className="mb-2 text-orange-500" size={18} />

                <p className="text-xs text-slate-500">Temperature</p>

                <h4 className="font-semibold">{bin.temp}</h4>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span
                className={`rounded-lg px-3 py-1 text-sm font-medium ${
                  bin.status === "Full"
                    ? "bg-red-100 text-red-700"
                    : bin.status === "Almost Full"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                }`}
              >
                {bin.status}
              </span>

              <Flame className="text-red-500" size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
