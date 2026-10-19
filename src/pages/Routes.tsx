import { useEffect, useState } from "react";
import { MapPinned, Route as RouteIcon, Clock3, RefreshCw } from "lucide-react";
import { friendlyError, selectRows } from "../lib/supabaseData";

interface TicketRoute {
  id: string;
  address: string | null;
  status: string | null;
  lat: number | null;
  lng: number | null;
  pickup_latitude: number | null;
  pickup_longitude: number | null;
  assigned_collector_id: string | null;
  scheduled_for: string | null;
  created_at: string | null;
}
interface CollectorLocation { collector_id: string; latitude: number; longitude: number; updated_at: string | null; }

export default function RoutesPage() {
  const [tickets, setTickets] = useState<TicketRoute[]>([]);
  const [locations, setLocations] = useState<CollectorLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    const results = await Promise.allSettled([
      selectRows<TicketRoute>("pickup_tickets", { select: "id,address,status,lat,lng,pickup_latitude,pickup_longitude,assigned_collector_id,scheduled_for,created_at", order: "created_at.desc", limit: "500" }),
      selectRows<CollectorLocation>("collector_locations", { select: "collector_id,latitude,longitude,updated_at", order: "updated_at.desc", limit: "500" }),
    ]);
    setTickets(results[0].status === "fulfilled" ? results[0].value : []);
    setLocations(results[1].status === "fulfilled" ? results[1].value : []);
    const failure = results.find((result) => result.status === "rejected");
    if (failure?.status === "rejected") setError(friendlyError(failure.reason));
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  const pending = tickets.filter((ticket) => ["pending_assignment", "pending_ai"].includes(ticket.status || "")).length;
  const active = tickets.filter((ticket) => ["accepted", "arrived"].includes(ticket.status || "")).length;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-4xl font-bold text-slate-800">Pickup & Route Operations</h1><p className="mt-2 text-slate-500">Ticket locations and collector GPS positions from Supabase.</p></div><button onClick={() => void load()} className="flex items-center gap-2 rounded-xl border border-[#DCEFD9] bg-white px-4 py-3"><RefreshCw size={16} /> Refresh</button></div>
    {error ? <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Some tables may need SELECT policies.</div> : null}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Metric icon={<RouteIcon className="text-green-700" />} label="Pickup Tickets" value={loading ? "…" : tickets.length.toLocaleString("en-IN")} /><Metric icon={<Clock3 className="text-green-700" />} label="Awaiting Assignment" value={loading ? "…" : pending.toLocaleString("en-IN")} /><Metric icon={<MapPinned className="text-green-700" />} label="Latest Collector Locations" value={loading ? "…" : locations.length.toLocaleString("en-IN")} /></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><h2 className="text-xl font-semibold text-slate-800">Collector GPS</h2><p className="mt-1 text-sm text-slate-500">Latest saved coordinates; a live map needs a map provider/API key, which is not configured here.</p>
      {loading ? <p className="py-8 text-center text-slate-500">Loading GPS positions…</p> : locations.length === 0 ? <p className="py-8 text-center text-slate-500">No collector locations are currently visible.</p> : <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[600px]"><thead className="bg-[#F7FCF8] text-left text-sm"><tr><th className="p-3">Collector ID</th><th>Latitude</th><th>Longitude</th><th>Last Update</th></tr></thead><tbody>{locations.map((loc) => <tr key={loc.collector_id} className="border-t"><td className="p-3">{loc.collector_id.slice(0, 12)}</td><td>{Number(loc.latitude).toFixed(6)}</td><td>{Number(loc.longitude).toFixed(6)}</td><td>{loc.updated_at ? new Date(loc.updated_at).toLocaleString("en-IN") : "—"}</td></tr>)}</tbody></table></div>}
    </div>
    <div className="overflow-x-auto rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm"><h2 className="p-5 text-xl font-semibold">Pickup Locations</h2><table className="w-full min-w-[700px]"><thead className="bg-[#F7FCF8] text-left text-sm"><tr><th className="p-4">Ticket</th><th>Address</th><th>Coordinates</th><th>Collector</th><th>Status</th></tr></thead><tbody>{loading ? <tr><td colSpan={5} className="p-8 text-center">Loading…</td></tr> : tickets.length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-slate-500">No pickup tickets found.</td></tr> : tickets.map((t) => { const lat = t.pickup_latitude ?? t.lat; const lng = t.pickup_longitude ?? t.lng; return <tr key={t.id} className="border-t"><td className="p-4 font-medium">{t.id.slice(0, 8).toUpperCase()}</td><td>{t.address || "Address not provided"}</td><td>{lat != null && lng != null ? `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}` : "Coordinates unavailable"}</td><td>{t.assigned_collector_id?.slice(0, 8) || "Unassigned"}</td><td><span className="rounded-lg bg-slate-100 px-3 py-1 text-xs capitalize">{(t.status || "unknown").replaceAll("_", " ")}</span></td></tr>; })}</tbody></table></div>
  </div>;
}
function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) { return <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><div className="mb-3">{icon}</div><p className="text-sm text-slate-500">{label}</p><h2 className="mt-2 text-3xl font-bold">{value}</h2></div>; }
