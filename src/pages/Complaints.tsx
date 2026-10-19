import { AlertTriangle, Database } from "lucide-react";

export default function Complaints() {
  return <div className="space-y-6">
    <div><h1 className="text-4xl font-bold text-slate-800">Complaints</h1><p className="mt-2 text-slate-500">Citizen complaint management.</p></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-8 shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50"><AlertTriangle className="text-amber-600" size={26} /></div>
      <h2 className="mt-5 text-xl font-semibold text-slate-800">Complaint data is not in the current schema</h2>
      <p className="mt-2 max-w-3xl text-slate-600">The supplied database schema has pickup tickets and AI verification, but no dedicated complaints table or complaint fields. This page no longer displays fabricated complaint IDs or statuses. Add a complaints table before enabling complaint tracking.</p>
      <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F7FCF8] p-4 text-sm text-slate-600"><Database className="mt-0.5 shrink-0 text-[#2E7D32]" size={18} /><span>Recommended fields: id, user_id, pickup_ticket_id (optional), subject, description, priority, status, assigned_to, resolution_notes, created_at, updated_at, resolved_at. Apply RLS so citizens can access only their own complaints and authorized admins can manage all complaints.</span></div>
    </div>
  </div>;
}
