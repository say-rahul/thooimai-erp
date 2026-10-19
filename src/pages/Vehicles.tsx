import { Database, Truck } from "lucide-react";

export default function Vehicles() {
  return <div className="space-y-6">
    <div><h1 className="text-4xl font-bold text-slate-800">Fleet Management</h1><p className="mt-2 text-slate-500">Municipal vehicle registry and availability.</p></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-8 shadow-sm"><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDF8F0]"><Truck className="text-[#2E7D32]" size={26} /></div><h2 className="mt-5 text-xl font-semibold text-slate-800">Vehicle registry is not in the current schema</h2><p className="mt-2 max-w-3xl text-slate-600">Collector GPS locations are available, but there is no vehicle table for registration number, vehicle type, driver assignment, fuel, or maintenance. This page avoids treating sample vehicles as real fleet records.</p><div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F7FCF8] p-4 text-sm text-slate-600"><Database className="mt-0.5 shrink-0 text-[#2E7D32]" size={18} /><span>Recommended fields: id, registration_number, vehicle_type, assigned_collector_id, status, fuel_level, last_service_at, created_at, updated_at. Link vehicles to authenticated collectors with foreign keys where appropriate.</span></div></div>
  </div>;
}
