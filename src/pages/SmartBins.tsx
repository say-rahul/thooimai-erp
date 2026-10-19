import { Database, Trash2 } from "lucide-react";

export default function SmartBins() {
  return <div className="space-y-6">
    <div><h1 className="text-4xl font-bold text-slate-800">Smart Bin Monitoring</h1><p className="mt-2 text-slate-500">IoT sensor and bin telemetry.</p></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-8 shadow-sm"><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDF8F0]"><Trash2 className="text-[#2E7D32]" size={26} /></div><h2 className="mt-5 text-xl font-semibold text-slate-800">No smart-bin telemetry table found</h2><p className="mt-2 max-w-3xl text-slate-600">The current schema does not include bin IDs, fill levels, battery, temperature, or sensor readings. To avoid showing fake live sensor values, this module is waiting for a bin telemetry table.</p><div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F7FCF8] p-4 text-sm text-slate-600"><Database className="mt-0.5 shrink-0 text-[#2E7D32]" size={18} /><span>Recommended tables: smart_bins (id, bin_code, latitude, longitude, ward, is_active) and bin_readings (id, bin_id, fill_level, battery_level, temperature, flame_detected, recorded_at). Store telemetry with timestamps and use RLS for authorized municipal operators.</span></div></div>
  </div>;
}
