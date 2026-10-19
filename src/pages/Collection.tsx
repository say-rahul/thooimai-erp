import { useEffect, useMemo, useState } from "react";
import { Search, Trash2, CircleCheck, Clock3, ClipboardList, RefreshCw } from "lucide-react";
import { friendlyError, selectRows } from "../lib/supabaseData";

interface PickupTicket {
  id: string;
  address: string | null;
  waste_category: string | null;
  waste_type: string | null;
  status: string | null;
  assigned_collector_id: string | null;
  estimated_wage: number | null;
  distance_km: number | null;
  created_at: string | null;
  scheduled_for: string | null;
  ai_predicted_category: string | null;
  ai_confidence: number | null;
}

const statusClasses: Record<string, string> = {
  completed: "bg-green-100 text-green-700",
  arrived: "bg-blue-100 text-blue-700",
  accepted: "bg-blue-100 text-blue-700",
  pending_assignment: "bg-yellow-100 text-yellow-800",
  pending_ai: "bg-purple-100 text-purple-700",
  rejected: "bg-red-100 text-red-700",
};

function labelStatus(status: string | null) {
  return (status || "unknown").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function Collection() {
  const [tickets, setTickets] = useState<PickupTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  async function loadTickets() {
    setLoading(true);
    setError("");
    try {
      const rows = await selectRows<PickupTicket>("pickup_tickets", {
        select: "id,address,waste_category,waste_type,status,assigned_collector_id,estimated_wage,distance_km,created_at,scheduled_for,ai_predicted_category,ai_confidence",
        order: "created_at.desc",
        limit: "500",
      });
      setTickets(rows);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadTickets(); }, []);

  const categories = useMemo(
    () => [...new Set(tickets.map((ticket) => ticket.waste_category || ticket.waste_type).filter((value): value is string => Boolean(value)))].sort(),
    [tickets],
  );
  const filtered = useMemo(() => tickets.filter((ticket) => {
    const text = [ticket.id, ticket.address, ticket.waste_category, ticket.waste_type, ticket.assigned_collector_id, ticket.status]
      .filter(Boolean).join(" ").toLowerCase();
    return text.includes(search.toLowerCase()) &&
      (category === "all" || (ticket.waste_category || ticket.waste_type) === category) &&
      (status === "all" || ticket.status === status);
  }), [tickets, search, category, status]);

  const today = new Date().toDateString();
  const todaysTickets = tickets.filter((ticket) => ticket.created_at && new Date(ticket.created_at).toDateString() === today).length;
  const completed = tickets.filter((ticket) => ticket.status === "completed").length;
  const pending = tickets.filter((ticket) => ["pending_ai", "pending_assignment"].includes(ticket.status || "")).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">Waste Collection</h1>
          <p className="mt-2 text-slate-500">Live pickup tickets from your Supabase database.</p>
        </div>
        <button onClick={() => void loadTickets()} className="flex items-center gap-2 rounded-[12px] border border-[#DCEFD9] bg-white px-4 py-3 text-slate-700 hover:bg-[#F7FCF8]">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error ? <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Check the anon key and SELECT policy for pickup_tickets.</div> : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={<ClipboardList className="text-[#2E7D32]" />} title="Total Requests" value={loading ? "…" : tickets.length.toLocaleString("en-IN")} />
        <Stat icon={<Clock3 className="text-[#2E7D32]" />} title="Created Today" value={loading ? "…" : todaysTickets.toLocaleString("en-IN")} />
        <Stat icon={<CircleCheck className="text-[#2E7D32]" />} title="Completed Requests" value={loading ? "…" : completed.toLocaleString("en-IN")} />
        <Stat icon={<Trash2 className="text-[#2E7D32]" />} title="Awaiting Assignment / AI" value={loading ? "…" : pending.toLocaleString("en-IN")} />
      </div>

      <div className="flex flex-col gap-3 rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] px-4 py-2">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ID, address, collector…" className="min-w-0 outline-none" />
        </div>
        <div className="flex flex-wrap gap-3">
          <select aria-label="Filter by waste category" value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-[#DCEFD9] bg-white px-4 py-2">
            <option value="all">All Waste Types</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-[#DCEFD9] bg-white px-4 py-2">
            <option value="all">All Statuses</option>
            {[...new Set(tickets.map((ticket) => ticket.status).filter((value): value is string => Boolean(value)))].sort().map((item) => <option key={item} value={item}>{labelStatus(item)}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full min-w-[900px]">
          <thead className="bg-[#F7FCF8] text-left text-sm text-slate-600">
            <tr><th className="p-4">Request</th><th>Pickup Location</th><th>Waste Category</th><th>Collector ID</th><th>Distance</th><th>Est. Wage</th><th>Status</th><th>Created</th></tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={8} className="p-10 text-center text-slate-500">Loading pickup tickets…</td></tr> :
              filtered.length === 0 ? <tr><td colSpan={8} className="p-10 text-center text-slate-500">{error ? "Data is unavailable until the database connection is fixed." : "No pickup tickets match these filters."}</td></tr> :
              filtered.map((ticket) => (
                <tr key={ticket.id} className="border-t border-slate-100 hover:bg-[#FAFFFB]">
                  <td className="p-4 font-medium text-slate-800" title={ticket.id}>{ticket.id.slice(0, 8).toUpperCase()}</td>
                  <td className="max-w-[240px] truncate pr-3 text-sm" title={ticket.address || ""}>{ticket.address || "Location not provided"}</td>
                  <td><div className="font-medium">{ticket.waste_category || ticket.waste_type || "Unspecified"}</div>{ticket.ai_predicted_category && ticket.ai_predicted_category !== ticket.waste_category ? <div className="mt-1 text-xs text-slate-400">AI: {ticket.ai_predicted_category}{ticket.ai_confidence != null ? ` · ${Math.round(ticket.ai_confidence * 100)}% confidence` : ""}</div> : null}</td>
                  <td className="text-sm">{ticket.assigned_collector_id ? ticket.assigned_collector_id.slice(0, 8) : "Unassigned"}</td>
                  <td>{ticket.distance_km == null ? "—" : `${Number(ticket.distance_km).toFixed(1)} km`}</td>
                  <td>{ticket.estimated_wage == null ? "—" : `₹${Number(ticket.estimated_wage).toLocaleString("en-IN")}`}</td>
                  <td><span className={`rounded-lg px-3 py-1 text-xs font-medium ${statusClasses[ticket.status || ""] || "bg-slate-100 text-slate-700"}`}>{labelStatus(ticket.status)}</span></td>
                  <td className="pr-4 text-sm text-slate-500">{ticket.created_at ? new Date(ticket.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—"}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400">Showing up to 500 newest tickets. Weight, vehicle, and ward are not shown because those fields are not present in the supplied schema.</p>
    </div>
  );
}

function Stat({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><div className="mb-4">{icon}</div><p className="text-sm text-slate-500">{title}</p><h2 className="mt-2 text-3xl font-bold text-slate-800">{value}</h2></div>;
}
