import { useEffect, useState } from "react";
import { BrainCircuit, Sparkles, RefreshCw, BadgeCheck, AlertTriangle } from "lucide-react";
import { friendlyError, selectRows } from "../lib/supabaseData";

interface Prediction {
  id: string;
  predicted_material: string | null;
  category: string | null;
  confidence: number | null;
  predictions: Record<string, number> | null;
  image_filename: string | null;
  created_at: string | null;
}
interface TicketAI {
  id: string;
  ai_predicted_category: string | null;
  ai_confidence: number | null;
  ai_verification_status: string | null;
  waste_category: string | null;
  created_at: string | null;
}

export default function AIInsights() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [tickets, setTickets] = useState<TicketAI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true); setError("");
    const results = await Promise.allSettled([
      selectRows<Prediction>("waste_predictions", { select: "id,predicted_material,category,confidence,predictions,image_filename,created_at", order: "created_at.desc", limit: "200" }),
      selectRows<TicketAI>("pickup_tickets", { select: "id,ai_predicted_category,ai_confidence,ai_verification_status,waste_category,created_at", order: "created_at.desc", limit: "500" }),
    ]);
    setPredictions(results[0].status === "fulfilled" ? results[0].value : []);
    setTickets(results[1].status === "fulfilled" ? results[1].value : []);
    const failure = results.find((result) => result.status === "rejected");
    if (failure?.status === "rejected") setError(friendlyError(failure.reason));
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  const verified = tickets.filter((t) => t.ai_verification_status === "verified").length;
  const mismatch = tickets.filter((t) => t.ai_verification_status === "mismatch").length;
  const average = predictions.filter((p) => p.confidence != null);
  const averageConfidence = average.length ? average.reduce((sum, p) => sum + Number(p.confidence), 0) / average.length : null;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-4xl font-bold text-slate-800">AI Insights</h1><p className="mt-2 text-slate-500">Observed waste classification results and verification status.</p></div><button onClick={() => void load()} className="flex items-center gap-2 rounded-xl border border-[#DCEFD9] bg-white px-4 py-3"><RefreshCw size={16} /> Refresh</button></div>
    {error ? <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Check SELECT policies for the AI tables.</div> : null}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric icon={<BrainCircuit className="text-green-700" />} title="Stored Predictions" value={loading ? "…" : predictions.length.toLocaleString("en-IN")} />
      <Metric icon={<Sparkles className="text-green-700" />} title="Average Confidence" value={loading ? "…" : averageConfidence == null ? "—" : `${(averageConfidence <= 1 ? averageConfidence * 100 : averageConfidence).toFixed(1)}%`} />
      <Metric icon={<BadgeCheck className="text-green-700" />} title="Verified Tickets" value={loading ? "…" : verified.toLocaleString("en-IN")} />
      <Metric icon={<AlertTriangle className="text-orange-500" />} title="Category Mismatches" value={loading ? "…" : mismatch.toLocaleString("en-IN")} />
    </div>
    <div className="overflow-x-auto rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm"><h2 className="p-5 text-xl font-semibold text-slate-800">Recent AI Predictions</h2><table className="w-full min-w-[720px]"><thead className="bg-[#F7FCF8] text-left text-sm"><tr><th className="p-4">Prediction ID</th><th>Predicted Material</th><th>Category</th><th>Confidence</th><th>Image</th><th>Recorded</th></tr></thead><tbody>{loading ? <tr><td colSpan={6} className="p-8 text-center text-slate-500">Loading AI predictions…</td></tr> : predictions.length === 0 ? <tr><td colSpan={6} className="p-8 text-center text-slate-500">No stored predictions are visible in waste_predictions.</td></tr> : predictions.map((p) => <tr key={p.id} className="border-t"><td className="p-4 font-medium">{p.id.slice(0, 8).toUpperCase()}</td><td>{p.predicted_material || "—"}</td><td>{p.category || "—"}</td><td>{p.confidence == null ? "—" : `${(Number(p.confidence) <= 1 ? Number(p.confidence) * 100 : Number(p.confidence)).toFixed(1)}%`}</td><td className="max-w-[180px] truncate">{p.image_filename || "—"}</td><td>{p.created_at ? new Date(p.created_at).toLocaleString("en-IN") : "—"}</td></tr>)}</tbody></table></div>
    <div className="overflow-x-auto rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm"><h2 className="p-5 text-xl font-semibold text-slate-800">Ticket AI Verification</h2><table className="w-full min-w-[650px]"><thead className="bg-[#F7FCF8] text-left text-sm"><tr><th className="p-4">Ticket</th><th>AI Category</th><th>Citizen Category</th><th>Verification</th><th>Confidence</th></tr></thead><tbody>{loading ? <tr><td colSpan={5} className="p-8 text-center">Loading…</td></tr> : tickets.filter((t) => t.ai_predicted_category || t.ai_verification_status).length === 0 ? <tr><td colSpan={5} className="p-8 text-center text-slate-500">No ticket AI verification records found.</td></tr> : tickets.filter((t) => t.ai_predicted_category || t.ai_verification_status).map((t) => <tr key={t.id} className="border-t"><td className="p-4">{t.id.slice(0, 8).toUpperCase()}</td><td>{t.ai_predicted_category || "—"}</td><td>{t.waste_category || "—"}</td><td><span className="rounded-lg bg-slate-100 px-3 py-1 text-xs capitalize">{(t.ai_verification_status || "pending").replaceAll("_", " ")}</span></td><td>{t.ai_confidence == null ? "—" : `${(Number(t.ai_confidence) <= 1 ? Number(t.ai_confidence) * 100 : Number(t.ai_confidence)).toFixed(1)}%`}</td></tr>)}</tbody></table></div>
    <p className="text-xs text-slate-400">Confidence values at or below 1 are displayed as percentages. Recommendations such as fuel savings or route optimization are not invented because no corresponding model/output tables were supplied.</p>
  </div>;
}
function Metric({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) { return <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><div className="mb-3">{icon}</div><p className="text-sm text-slate-500">{title}</p><h2 className="mt-2 text-3xl font-bold">{value}</h2></div>; }
