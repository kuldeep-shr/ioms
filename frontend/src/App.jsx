import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import { ToastProvider } from "./components/Toast.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import Customers from "./pages/Customers.jsx";
import Orders from "./pages/Orders.jsx";

const tabs = [
  ["/dashboard", "Dashboard"],
  ["/products", "Products"],
  ["/customers", "Customers"],
  ["/orders", "Orders"],
];

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <header className="bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
            <span className="font-bold text-lg tracking-tight">📦 IOMS</span>
            <nav className="flex gap-1 flex-wrap">
              {tabs.map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium ${
                      isActive ? "bg-indigo-600" : "text-slate-300 hover:bg-slate-800"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>
      </div>
    </ToastProvider>
  );
}
