import { Search, Plus, Package } from "lucide-react";

const inventory = [
  {
    id: "INV001",
    item: "Safety Gloves",
    stock: 320,
    unit: "Pairs",
    status: "In Stock",
  },
  {
    id: "INV002",
    item: "Garbage Bags",
    stock: 52,
    unit: "Bundles",
    status: "Low Stock",
  },
  {
    id: "INV003",
    item: "Face Masks",
    stock: 0,
    unit: "Boxes",
    status: "Out of Stock",
  },
];

export default function Inventory() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">Inventory</h1>

          <p className="mt-2 text-slate-500">
            Manage municipal equipment and supplies.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-[#2E7D32] px-5 py-3 text-white">
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-[#DCEFD9] bg-white p-3 shadow-sm">
        <Search size={18} />

        <input
          className="w-full outline-none"
          placeholder="Search inventory..."
        />
      </div>

      <div className="overflow-hidden rounded-[14px] border border-[#DCEFD9] bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-[#F7FCF8]">
            <tr>
              <th className="p-4 text-left">ID</th>

              <th>Item</th>

              <th>Stock</th>

              <th>Unit</th>

              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {inventory.map((item) => (
              <tr key={item.id} className="border-t hover:bg-[#FAFFFB]">
                <td className="p-4">{item.id}</td>

                <td className="flex items-center gap-2 py-4">
                  <Package size={18} className="text-[#2E7D32]" />
                  {item.item}
                </td>

                <td>{item.stock}</td>

                <td>{item.unit}</td>

                <td>
                  <span
                    className={`rounded-lg px-3 py-1 text-sm ${
                      item.status === "In Stock"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Low Stock"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
