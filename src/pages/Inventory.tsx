import { Database, Package } from "lucide-react";

export default function Inventory() {
  return <div className="space-y-6">
    <div><h1 className="text-4xl font-bold text-slate-800">Inventory</h1><p className="mt-2 text-slate-500">Municipal equipment and supply tracking.</p></div>
    <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-8 shadow-sm"><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EDF8F0]"><Package className="text-[#2E7D32]" size={26} /></div><h2 className="mt-5 text-xl font-semibold text-slate-800">Inventory tables are not configured</h2><p className="mt-2 max-w-3xl text-slate-600">The supplied schema has no equipment, stock, or purchase tables. Sample inventory values have been removed so the ERP does not imply that stock levels are real.</p><div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F7FCF8] p-4 text-sm text-slate-600"><Database className="mt-0.5 shrink-0 text-[#2E7D32]" size={18} /><span>Recommended tables: inventory_items (id, sku, name, unit, reorder_level, is_active) and inventory_transactions (id, item_id, quantity_delta, transaction_type, notes, created_by, created_at). Derive current stock from transactions rather than manually duplicating totals.</span></div></div>
  </div>;
}
