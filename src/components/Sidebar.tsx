import {
  LayoutDashboard,
  Users,
  Truck,
  Route,
  Trash2,
  AlertTriangle,
  ClipboardList,
  Boxes,
  FileBarChart2,
  BrainCircuit,
  Settings,
  ChevronLeft,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

const operations = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Employees", path: "/employees" },
  { icon: Truck, label: "Vehicles", path: "/vehicles" },
  { icon: Route, label: "Routes", path: "/routes" },
  { icon: Trash2, label: "Smart Bins", path: "/bins" },
  { icon: ClipboardList, label: "Waste Collection", path: "/collection" },
];

const management = [
  { icon: AlertTriangle, label: "Complaints", path: "/complaints" },
  { icon: Boxes, label: "Inventory", path: "/inventory" },
  { icon: FileBarChart2, label: "Reports", path: "/reports" },
  { icon: BrainCircuit, label: "AI Insights", path: "/ai" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const renderMenu = (items: typeof operations, heading: string) => (
    <>
      {!collapsed && (
        <p className="mb-3 mt-6 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          {heading}
        </p>
      )}

      <div
        className={`space-y-2 ${collapsed ? "flex flex-col items-center" : ""}`}
      >
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink key={item.label} to={item.path}>
              {({ isActive }) => (
                <motion.div
                  whileHover={{
                    x: 6,
                    scale: 1.02,
                  }}
                  transition={{ duration: 0.18 }}
                  className={`group relative flex items-center ${
                    collapsed
                      ? "justify-center h-12 w-12 rounded-2xl"
                      : "gap-4 rounded-xl px-4 py-3.5"
                  } transition-all duration-200 ${
                    isActive
                      ? "bg-[#EDF8F0] text-[#2E7D32]"
                      : "text-slate-600 hover:bg-linear-to-r from-[#F7FCF8] to-[#F2FBF4]"
                  }`}
                >
                  {isActive && !collapsed && (
                    <motion.div
                      layoutId="active-sidebar"
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-[#2E7D32]"
                    />
                  )}

                  <Icon
                    size={20}
                    className={`transition ${
                      isActive ? "text-[#2E7D32]" : "text-slate-500"
                    }`}
                  />

                  {!collapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </motion.div>
              )}
            </NavLink>
          );
        })}
      </div>
    </>
  );

  return (
    <motion.aside
      animate={{ width: collapsed ? 88 : 270 }}
      transition={{ duration: 0.25 }}
      className="flex h-screen flex-col border-r border-[#E7EFE8] bg-[#FCFEFD] shadow-[8px_0_30px_rgba(0,0,0,0.04)]"
    >
      {/* Header */}

      <div className="border-b border-[#EEF5EF] px-5 py-5">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2E7D32] shadow-sm">
                <Trash2 size={20} strokeWidth={2.4} className="text-white" />
              </div>

              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
                  THOOIMAI ERP
                </h1>

                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#2E7D32]">
                  Municipal Waste
                </p>
              </div>
            </div>
          )}

          {collapsed && (
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#2E7D32]">
              <Trash2 size={20} className="text-white" />
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg border border-[#E4EFE7] bg-white p-2 transition hover:bg-[#F6FBF7]"
          >
            <ChevronLeft
              size={16}
              className={`transition-transform ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {renderMenu(operations, "Operations")}
        {renderMenu(management, "Management")}
      </div>

      {/* Footer */}
      <div className="border-t border-[#EEF5EF] p-4">
        <div
          className={`rounded-2xl bg-[#F7FCF8] ${
            collapsed
              ? "flex justify-center p-3"
              : "flex items-center gap-3 p-3"
          }`}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2E7D32] text-white">
            <ShieldCheck size={20} />
          </div>

          {!collapsed && (
            <div>
              <h4 className="text-sm font-semibold text-slate-800">
                Municipal Admin
              </h4>
              <p className="text-xs text-slate-500">Chennai Corporation</p>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
