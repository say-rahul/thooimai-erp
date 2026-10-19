import { useEffect, useMemo, useState } from "react";
import { Search, Users, UserCheck, UserX, RefreshCw } from "lucide-react";
import { friendlyError, selectRows } from "../lib/supabaseData";

interface Profile {
  id: string;
  name: string | null;
  phone: string | null;
  account_type: string | null;
  is_verified: boolean | null;
  is_blocked: boolean | null;
  civic_points: number | null;
  created_at: string | null;
}

export default function Employees() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [accountType, setAccountType] = useState("all");

  async function loadProfiles() {
    setLoading(true);
    setError("");
    try {
      const rows = await selectRows<Profile>("profiles", {
        select: "id,name,phone,account_type,is_verified,is_blocked,civic_points,created_at",
        order: "created_at.desc",
        limit: "500",
      });
      setProfiles(rows);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadProfiles(); }, []);

  const filtered = useMemo(() => profiles.filter((profile) => {
    const text = [profile.name, profile.phone, profile.id, profile.account_type].filter(Boolean).join(" ").toLowerCase();
    return text.includes(search.toLowerCase()) && (accountType === "all" || profile.account_type === accountType);
  }), [profiles, search, accountType]);

  const verified = profiles.filter((profile) => profile.is_verified).length;
  const blocked = profiles.filter((profile) => profile.is_blocked).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-4xl font-bold text-slate-800">Citizen Profiles</h1><p className="mt-2 text-slate-500">Registered household and business accounts from Supabase profiles.</p></div>
        <button onClick={() => void loadProfiles()} className="flex items-center gap-2 rounded-xl border border-[#DCEFD9] bg-white px-4 py-3 text-slate-700 hover:bg-[#F7FCF8]"><RefreshCw size={16} /> Refresh</button>
      </div>

      {error ? <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error} Check the anon key and SELECT policy for profiles.</div> : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat icon={<Users className="text-[#2E7D32]" />} title="Visible Profiles" value={loading ? "…" : profiles.length.toLocaleString("en-IN")} />
        <Stat icon={<UserCheck className="text-green-600" />} title="Verified Accounts" value={loading ? "…" : verified.toLocaleString("en-IN")} />
        <Stat icon={<UserX className="text-orange-500" />} title="Blocked Accounts" value={loading ? "…" : blocked.toLocaleString("en-IN")} />
      </div>

      <div className="flex flex-col gap-3 rounded-[14px] border border-[#DCEFD9] bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 rounded-xl border border-[#E5EFE7] px-4 py-2"><Search size={18} className="text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, phone, profile ID…" className="min-w-0 outline-none" /></div>
        <select aria-label="Filter account type" value={accountType} onChange={(event) => setAccountType(event.target.value)} className="rounded-xl border border-[#DCEFD9] bg-white px-4 py-2"><option value="all">All Account Types</option><option value="household">Household</option><option value="business">Business</option></select>
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full min-w-[760px]">
          <thead className="bg-[#F7FCF8] text-left text-sm text-slate-600"><tr><th className="p-4">Profile ID</th><th>Name</th><th>Phone</th><th>Account Type</th><th>Verification</th><th>Civic Points</th><th>Account Status</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="p-10 text-center text-slate-500">Loading profiles…</td></tr> :
              filtered.length === 0 ? <tr><td colSpan={7} className="p-10 text-center text-slate-500">{error ? "Profile data is unavailable until the database connection is fixed." : "No profiles match these filters."}</td></tr> :
              filtered.map((profile) => <tr key={profile.id} className="border-t border-slate-100 hover:bg-[#FAFFFB]">
                <td className="p-4 font-medium" title={profile.id}>{profile.id.slice(0, 8).toUpperCase()}</td>
                <td>{profile.name || "Name not provided"}</td>
                <td>{profile.phone || "—"}</td>
                <td><span className="rounded-lg bg-green-50 px-3 py-1 text-sm capitalize text-green-700">{profile.account_type || "unknown"}</span></td>
                <td><span className={`rounded-lg px-3 py-1 text-sm ${profile.is_verified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-800"}`}>{profile.is_verified ? "Verified" : "Pending"}</span></td>
                <td>{profile.civic_points ?? "—"}</td>
                <td><span className={`rounded-lg px-3 py-1 text-sm ${profile.is_blocked ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>{profile.is_blocked ? "Blocked" : "Active"}</span></td>
              </tr>)}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400">This schema exposes citizen/business profiles, not employee attendance or job roles. Only profile fields that exist in the database are displayed.</p>
    </div>
  );
}

function Stat({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm"><div className="mb-3">{icon}</div><p className="text-sm text-slate-500">{title}</p><h2 className="mt-2 text-3xl font-bold text-slate-800">{value}</h2></div>;
}
