import { useEffect, useState } from "react";
import { ClipboardList, Users, Clock3, CheckCircle2 } from "lucide-react";
import KpiCard from "../components/dashboard/KpiCard";
import WasteTrendChart, { type WasteTrendPoint } from "../components/dashboard/WasteTrendChart";
import WasteTypeChart, { type WasteCategoryPoint } from "../components/dashboard/WasteTypeChart";
import { countRows, friendlyError, selectRows } from "../lib/supabaseData";

interface TicketChartRow {
  created_at: string;
  waste_category: string | null;
  waste_type: string | null;
}

interface DashboardData {
  tickets: number | null;
  profiles: number | null;
  activeOrders: number | null;
  pendingAssignment: number | null;
  trend: WasteTrendPoint[];
  categories: WasteCategoryPoint[];
}

const emptyData: DashboardData = {
  tickets: null, profiles: null, activeOrders: null, pendingAssignment: null, trend: [], categories: [],
};

function formatCount(value: number | null) {
  return value === null ? "—" : value.toLocaleString("en-IN");
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError("");
      const since = new Date();
      since.setDate(since.getDate() - 6);
      since.setHours(0, 0, 0, 0);
      const results = await Promise.allSettled([
        countRows("pickup_tickets"),
        countRows("profiles"),
        countRows("ongoing_orders", { status: "in.(accepted,en_route,arrived)" }),
        countRows("pickup_tickets", { status: "eq.pending_assignment" }),
        selectRows<TicketChartRow>("pickup_tickets", {
          select: "created_at,waste_category,waste_type",
          created_at: `gte.${since.toISOString()}`,
          order: "created_at.asc",
          limit: "1000",
        }),
      ]);
      if (cancelled) return;
      const [tickets, profiles, activeOrders, pendingAssignment, ticketRows] = results;
      const failures = results.filter((result) => result.status === "rejected");
      if (failures.length) setError(friendlyError((failures[0] as PromiseRejectedResult).reason));

      const rows = ticketRows.status === "fulfilled" ? ticketRows.value : [];
      const days: WasteTrendPoint[] = [];
      for (let offset = 6; offset >= 0; offset--) {
        const date = new Date();
        date.setDate(date.getDate() - offset);
        const key = date.toLocaleDateString("en-CA");
        days.push({
          day: date.toLocaleDateString("en-IN", { weekday: "short" }),
          requests: rows.filter((row) => new Date(row.created_at).toLocaleDateString("en-CA") === key).length,
        });
      }
      const counts = new Map<string, number>();
      rows.forEach((row) => {
        const category = (row.waste_category || row.waste_type || "Unspecified").trim();
        counts.set(category, (counts.get(category) || 0) + 1);
      });
      setData({
        tickets: tickets.status === "fulfilled" ? tickets.value : null,
        profiles: profiles.status === "fulfilled" ? profiles.value : null,
        activeOrders: activeOrders.status === "fulfilled" ? activeOrders.value : null,
        pendingAssignment: pendingAssignment.status === "fulfilled" ? pendingAssignment.value : null,
        trend: days,
        categories: [...counts].map(([name, value]) => ({ name, value })),
      });
      setLoading(false);
    }
    void load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800">Municipal Operations</h1>
        <p className="mt-2 text-slate-500">Live overview from your Thooimai Supabase database.</p>
      </div>

      {!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY ? (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Supabase is not configured. Copy <code>.env.example</code> to <code>.env</code>, add your project URL and anon key, then restart the Vite server.
        </div>
      ) : null}
      {error ? (
        <div role="alert" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Some data could not be loaded: {error} Data for inaccessible tables is shown as unavailable, not as zero.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Pickup Requests" value={loading ? "…" : formatCount(data.tickets)} change="All records" icon={ClipboardList} color="#2E7D32" />
        <KpiCard title="Registered Profiles" value={loading ? "…" : formatCount(data.profiles)} change="Profiles table" icon={Users} color="#43A047" />
        <KpiCard title="Active Orders" value={loading ? "…" : formatCount(data.activeOrders)} change="Accepted / en route / arrived" icon={CheckCircle2} color="#66BB6A" />
        <KpiCard title="Pending Assignment" value={loading ? "…" : formatCount(data.pendingAssignment)} change="Awaiting collector" icon={Clock3} color="#FB8C00" positive={false} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8"><WasteTrendChart data={data.trend} /></div>
        <div className="xl:col-span-4"><WasteTypeChart data={data.categories} /></div>
      </div>
      <p className="mt-4 text-xs text-slate-400">Metrics are derived from pickup_tickets, profiles and ongoing_orders. Counts respect your Supabase Row Level Security policies.</p>
    </div>
  );
}
