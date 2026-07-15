import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import Vehicles from "../pages/Vehicles";
import RoutesPage from "../pages/Routes";
import SmartBins from "../pages/SmartBins";
import Collection from "../pages/Collection";
import Complaints from "../pages/Complaints";
import Inventory from "../pages/Inventory";
import Reports from "../pages/Reports";
import AIInsights from "../pages/AIInsights";
import Settings from "../pages/Settings";

export default function AppRouter() {
  return (
    <Routes>
      {/* All routes wrapped with AppLayout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/bins" element={<SmartBins />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/ai" element={<AIInsights />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
