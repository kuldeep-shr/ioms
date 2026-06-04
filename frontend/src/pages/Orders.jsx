import { useEffect, useState } from "react";
import api from "../api/client.js";
import Modal from "../components/Modal.jsx";
import { useToast } from "../components/Toast.jsx";

export default function Orders() {
  const toast = useToast();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ customer_id: "", product_id: "", quantity: 1 });

  const load = () => api.get("/orders").then((r) => setOrders(r.data));
  useEffect(() => {
    load();
    api.get("/products").then((r) => setProducts(r.data));
    api.get("/customers").then((r) => setCustomers(r.data));
  }, []);

  const selProduct = products.find((p) => p.id === Number(form.product_id));
  const estTotal = selProduct ? (selProduct.price * form.quantity).toFixed(2) : "0.00";

  const submit = async () => {
    if (!form.customer_id || !form.product_id) return toast("Select customer and product", "error");
    try {
      await api.post("/orders", {
        customer_id: Number(form.customer_id),
        product_id: Number(form.product_id),
        quantity: Number(form.quantity),
      });
      toast("Order created"); setOpen(false);
      setForm({ customer_id: "", product_id: "", quantity: 1 });
      load(); api.get("/products").then((r) => setProducts(r.data));
    } catch (e) { toast(e.response?.data?.detail || "Error creating order", "error"); }
  };

  const remove = async (id) => {
    try { await api.delete(`/orders/${id}`); toast("Order cancelled (stock restored)"); load(); }
    catch (e) { toast(e.response?.data?.detail || "Error", "error"); }
  };

  const view = async (id) => {
    const r = await api.get(`/orders/${id}`); setDetail(r.data);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders</h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>+ Create Order</button>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full">
          <thead><tr>
            <th className="th">#</th><th className="th">Customer</th><th className="th">Product</th>
            <th className="th">Qty</th><th className="th">Total</th><th className="th text-right">Actions</th>
          </tr></thead>
          <tbody>
            {orders.map((o) => {
              const c = customers.find((x) => x.id === o.customer_id);
              const p = products.find((x) => x.id === o.product_id);
              return (
                <tr key={o.id}>
                  <td className="td">{o.id}</td>
                  <td className="td font-medium">{c?.full_name || `#${o.customer_id}`}</td>
                  <td className="td">{p?.name || `#${o.product_id}`}</td>
                  <td className="td">{o.quantity}</td>
                  <td className="td font-semibold">${Number(o.total_amount).toFixed(2)}</td>
                  <td className="td text-right space-x-1">
                    <button className="btn btn-ghost" onClick={() => view(o.id)}>View</button>
                    <button className="btn btn-danger" onClick={() => remove(o.id)}>Cancel</button>
                  </td>
                </tr>
              );
            })}
            {!orders.length && <tr><td className="td text-slate-400" colSpan={6}>No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Create Order">
        <div className="space-y-3">
          <select className="input" value={form.customer_id} onChange={(e) => setForm({ ...form, customer_id: e.target.value })}>
            <option value="">Select customer</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
          <select className="input" value={form.product_id} onChange={(e) => setForm({ ...form, product_id: e.target.value })}>
            <option value="">Select product</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name} (stock: {p.quantity})</option>)}
          </select>
          <input className="input" type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          <div className="text-sm text-slate-600">Estimated total: <span className="font-semibold">${estTotal}</span></div>
          <button className="btn btn-primary w-full" onClick={submit}>Place Order</button>
        </div>
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={`Order #${detail?.id}`}>
        {detail && (
          <div className="space-y-2 text-sm">
            <div><span className="text-slate-500">Customer:</span> {detail.customer.full_name} ({detail.customer.email})</div>
            <div><span className="text-slate-500">Product:</span> {detail.product.name} — {detail.product.sku}</div>
            <div><span className="text-slate-500">Quantity:</span> {detail.quantity}</div>
            <div><span className="text-slate-500">Total:</span> <span className="font-semibold">${Number(detail.total_amount).toFixed(2)}</span></div>
            <div><span className="text-slate-500">Placed:</span> {new Date(detail.created_at).toLocaleString()}</div>
          </div>
        )}
      </Modal>
    </div>
  );
}
