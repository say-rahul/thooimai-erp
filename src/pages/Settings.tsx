import { useEffect, useState } from "react";
import { Building2, Bell, Shield, Moon, Save, Lock } from "lucide-react";

export default function Settings() {
  const [municipality, setMunicipality] = useState(
    "Greater Chennai Corporation",
  );
  const [administrator, setAdministrator] = useState("Municipal Commissioner");

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushAlerts, setPushAlerts] = useState(true);

  const [theme, setTheme] = useState("Light");

  useEffect(() => {
    const saved = localStorage.getItem("thooimai-settings");

    if (!saved) return;

    const settings = JSON.parse(saved);

    setMunicipality(settings.municipality);
    setAdministrator(settings.administrator);
    setEmailAlerts(settings.emailAlerts);
    setSmsAlerts(settings.smsAlerts);
    setPushAlerts(settings.pushAlerts);
    setTheme(settings.theme);
  }, []);

  const saveSettings = () => {
    localStorage.setItem(
      "thooimai-settings",
      JSON.stringify({
        municipality,
        administrator,
        emailAlerts,
        smsAlerts,
        pushAlerts,
        theme,
      }),
    );

    alert("Settings saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-slate-800">Settings</h1>

        <p className="mt-2 text-slate-500">
          Configure Thooimai ERP preferences.
        </p>
      </div>

      {/* Organization */}

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Building2 className="text-[#2E7D32]" />

          <h2 className="text-xl font-semibold">Organization</h2>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <input
            value={municipality}
            onChange={(e) => setMunicipality(e.target.value)}
            className="rounded-xl border border-[#DCEFD9] p-3 outline-none focus:border-[#2E7D32]"
            placeholder="Municipality Name"
          />

          <input
            value={administrator}
            onChange={(e) => setAdministrator(e.target.value)}
            className="rounded-xl border border-[#DCEFD9] p-3 outline-none focus:border-[#2E7D32]"
            placeholder="Administrator"
          />
        </div>
      </div>

      {/* Notifications */}

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Bell className="text-[#2E7D32]" />

          <h2 className="text-xl font-semibold">Notifications</h2>
        </div>

        <div className="space-y-4">
          <label className="flex items-center justify-between">
            Email Alerts
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="h-5 w-5 accent-green-700"
            />
          </label>

          <label className="flex items-center justify-between">
            SMS Alerts
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => setSmsAlerts(e.target.checked)}
              className="h-5 w-5 accent-green-700"
            />
          </label>

          <label className="flex items-center justify-between">
            Push Notifications
            <input
              type="checkbox"
              checked={pushAlerts}
              onChange={(e) => setPushAlerts(e.target.checked)}
              className="h-5 w-5 accent-green-700"
            />
          </label>
        </div>
      </div>

      {/* Security */}

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Shield className="text-[#2E7D32]" />

          <h2 className="text-xl font-semibold">Security</h2>
        </div>

        <button className="flex items-center gap-2 rounded-xl border border-[#DCEFD9] bg-[#F7FCF8] px-5 py-3 transition hover:bg-[#EDF8F0]">
          <Lock size={18} />
          Change Password
        </button>
      </div>

      {/* Appearance */}

      <div className="rounded-[14px] border border-[#DCEFD9] bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Moon className="text-[#2E7D32]" />

          <h2 className="text-xl font-semibold">Appearance</h2>
        </div>

        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="rounded-xl border border-[#DCEFD9] p-3 outline-none focus:border-[#2E7D32]"
        >
          <option value="Light">Light Theme</option>

          <option value="Dark">Dark Theme</option>

          <option value="System">System Default</option>
        </select>
      </div>

      {/* Save */}

      <button
        onClick={saveSettings}
        className="flex items-center gap-2 rounded-xl bg-[#2E7D32] px-6 py-3 font-medium text-white transition hover:bg-[#256B2B]"
      >
        <Save size={18} />
        Save Changes
      </button>
    </div>
  );
}
