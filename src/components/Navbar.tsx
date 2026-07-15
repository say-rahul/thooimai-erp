import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#DCEFD9] bg-white px-8">
      <h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>

      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-xl border border-[#DCEFD9] bg-[#F7FCF8] px-4 py-2">
          <Search size={18} className="text-slate-500" />
          <input
            placeholder="Search..."
            className="ml-2 bg-transparent outline-none"
          />
        </div>

        <button className="rounded-xl border border-[#DCEFD9] p-3">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
