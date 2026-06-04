import { useEffect, useState } from "react";
import api from "../api/client.js";

const cards = [
  ["total_products", "Total Products", "📦", "bg-indigo-50 text-indigo-700"],
  ["total_customers", "Total Customers", "👥", "bg-emerald-50 text-emerald-700"],
  ["total_orders", "Total Orders", "🧾", "bg-amber-50 text-amber-700"],
  ["low_stock_products", "Low Stock (<10)", "⚠️", "bg-rose-50 text-rose-700"],
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    api.get("/dashboard").then((r) => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(([key, label, icon, cls]) => (
          <div key={key} className="card">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3 ${cls}`}>{icon}</div>
            <div className="text-3xl font-bold">{stats ? stats[key] : "—"}</div>
            <div className="text-sm text-slate-500 mt-1">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
