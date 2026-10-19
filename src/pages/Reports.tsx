import { useEffect, useState } from "react";
import { FileBarChart2, Download, Calendar, RefreshCw } from "lucide-react";
import { countRows, friendlyError, selectRows } from "../lib/supabaseData";

interface Ticket { id: string; status: string | null; waste_category: string | null; waste_type: string | null; created_at: string | null; completed_at: string | null; estimated_wage: number | null; }
interface ReportItem { title: string; description: string; filename: string; rows: Record<string, string | number>[]; }
function downloadCsv(filename: string, rows: Record<string, string | number>[]) {
  if (!rows.length) return;
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const csv = [columns.join(","), ...rows.map((row) => columns.map((column) => {
    const value = String(row[column] ?? "");
    return `"${value.replaceAll('"', '""')}"`;
  }).join(","))].join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
}

export default function Reports() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [profilesCount, setProfilesCount] = useState<number | null>(null);
  const [ordersCount, setOrdersCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    const results = await Promise.allSettled([
      selectRows<Ticket>("pickup_tickets", { select: "id,status,waste_category,waste_type,created_at,completed_at,estimated_wage", order: "created_at.desc", limit: "5000" }),
      countRows("profiles"),
      countRows("ongoing_orders"),
    ]);
    setTickets(results[0].status === "fulfilled" ? results[0].value : []);
    setProfilesCount(results[1].status === "fulfilled" ? results[1].value : null);
    setOrdersCount(results[2].status === "fulfilled" ? results[2].value : null);
    const failure = results.find((result) => result.status === "rejected");
    if (failure?.status === "rejected") setError(friendlyError(failure.reason));
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  const completed = tickets.filter((t) => t.status === "completed").length;
  const reports: ReportItem[] = [
    { title: "Pickup Ticket Register", description: "Newest 5,000 pickup ticket records with status, category, timestamps and estimated wage.", filename: "pickup-ticket-register.csv", rows: tickets.map((t) => ({ ticket_id: t.id, status: t.status || "", waste_category: t.waste_category || t.waste_type || "", created_at: t.created_at || "", completed_at: t.completed_at || "", estimated_wage_inr: t.estimated_wage ?? "" })) },
    { title: "Waste Category Summary", description: "Ticket totals grouped by recorded waste category.", filename: "waste-category-summary.csv", rows: [...tickets.reduce((map, t) => { const key = t.waste_category || t.waste_type || "Unspecified"; map.set(key, (map.get(key) || 0) + 1); return map; }, new Map<string, number>())].map(([category, count]) => ({ waste_category: category, ticket_count: count })) },
    { title: "Daily Pickup Activity", description: "Ticket count and completed count by creation date.", filename: "daily-pickup-activity.csv", rows: [...tickets.reduce((map, t) => { const day = t.created_at ? new Date(t.created_at).toISOString().slice(0, 10) : "Unknown date"; const item = map.get(day) || { date: day, total_tickets: 0, completed_tickets: 0 }; item.total_tickets++; if (t.status === "completed") item.completed_tickets++; map.set(day, item); return map; }, new Map<string, { date: string; total_tickets: number; completed_tickets: number }>()).values()].sort((a, b) => a.date.localeCompare(b.date)) },
  ];
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-4xl font-bold text-slate-800">Reports</h1><p className="mt-2 text-slate-500">Export reports generated from current Supabase records.</p></div><button onClick={() => void load()} className="flex items-center gap-2 rounded-xl border border-[#DCEFD9] bg-white px-4 py-3"><RefreshCw size={16} /> Refresh</button></div>
    {error ? <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Some report totals may be unavailable due to RLS or configuration.</div> : null}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Stat title="Visible Pickup Tickets" value={loading ? "…" : tickets.length.toLocaleString("en-IN")} /><Stat title="Completed in Loaded Records" value={loading ? "…" : completed.toLocaleString("en-IN")} /><Stat title="Registered Profiles" value={loading ? "…" : profilesCount == null ? "—" : profilesCount.toLocaleString("en-IN")} /></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-5 shadow-sm"><div className="flex items-center gap-3"><div className="rounded-xl bg-[#EDF8F0] p-3"><FileBarChart2 className="text-[#2E7D32]" /></div><div><h2 className="text-xl font-semibold">Available exports</h2><p className="text-sm text-slate-500">{ordersCount == null ? "Ongoing order count unavailable" : `${ordersCount.toLocaleString("en-IN")} ongoing-order records visible`}</p></div></div>
      {reports.map((report) => <div key={report.title} className="mt-4 flex flex-col gap-4 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-4"><div className="rounded-xl bg-[#F7FCF8] p-3"><Calendar size={20} className="text-[#2E7D32]" /></div><div><h3 className="font-semibold text-slate-800">{report.title}</h3><p className="mt-1 text-sm text-slate-500">{report.description}</p><p className="mt-1 text-xs text-slate-400">{report.rows.length.toLocaleString("en-IN")} rows available</p></div></div><button disabled={loading || report.rows.length === 0} onClick={() => downloadCsv(report.filename, report.rows)} className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-white hover:bg-[#256B2B] disabled:cursor-not-allowed disabled:opacity-50"><Download size={16} /> Export CSV</button></div>)}
    </div>
    <p className="text-xs text-slate-400">Exports are generated in your browser from visible database rows and respect Supabase RLS. Ticket exports are limited to the newest 5,000 rows. Employee attendance, complaints, vehicle utilization and inventory reports are not offered because the supplied schema has no matching tables.</p>
  </div>;
}
function Stat({ title, value }: { title: string; value: string }) { return <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><p className="text-sm text-slate-500">{title}</p><h2 className="mt-2 text-3xl font-bold text-slate-800">{value}</h2></div>; }
