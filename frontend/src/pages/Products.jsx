import { useEffect, useState } from "react";
import api from "../api/client.js";
import Modal from "../components/Modal.jsx";
import { useToast } from "../components/Toast.jsx";

const empty = { name: "", sku: "", price: "", quantity: "" };

export default function Products() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get("/products").then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!form.name || !form.sku || form.price === "" || form.quantity === "") {
      return toast("All fields are required", "error");
    }
    const payload = { ...form, price: Number(form.price), quantity: Number(form.quantity) };
    try {
      if (editId) await api.put(`/products/${editId}`, payload);
      else await api.post("/products", payload);
      toast(editId ? "Product updated" : "Product added");
      setOpen(false); setForm(empty); setEditId(null); load();
    } catch (e) {
      toast(e.response?.data?.detail || "Error saving product", "error");
    }
  };

  const remove = async (id) => {
    try { await api.delete(`/products/${id}`); toast("Product deleted"); load(); }
    catch (e) { toast(e.response?.data?.detail || "Error", "error"); }
  };

  const edit = (p) => { setForm({ name: p.name, sku: p.sku, price: p.price, quantity: p.quantity }); setEditId(p.id); setOpen(true); };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <button className="btn btn-primary" onClick={() => { setForm(empty); setEditId(null); setOpen(true); }}>+ Add Product</button>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full">
          <thead><tr>
            <th className="th">Name</th><th className="th">SKU</th><th className="th">Price</th>
            <th className="th">Stock</th><th className="th text-right">Actions</th>
          </tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td className="td font-medium">{p.name}</td>
                <td className="td text-slate-500">{p.sku}</td>
                <td className="td">${Number(p.price).toFixed(2)}</td>
                <td className="td">
                  <span className={p.quantity < 10 ? "text-rose-600 font-semibold" : ""}>{p.quantity}</span>
                </td>
                <td className="td text-right space-x-1">
                  <button className="btn btn-ghost" onClick={() => edit(p)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => remove(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td className="td text-slate-400" colSpan={5}>No products yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editId ? "Edit Product" : "Add Product"}>
        <div className="space-y-3">
          <input className="input" placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="SKU / code" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          <input className="input" type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input className="input" type="number" min="0" placeholder="Quantity in stock" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          <button className="btn btn-primary w-full" onClick={submit}>{editId ? "Save Changes" : "Create Product"}</button>
        </div>
      </Modal>
    </div>
  );
}
