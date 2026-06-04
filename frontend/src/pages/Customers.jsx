import { useEffect, useState } from "react";
import api from "../api/client.js";
import Modal from "../components/Modal.jsx";
import { useToast } from "../components/Toast.jsx";

const empty = { full_name: "", email: "", phone: "" };

export default function Customers() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);

  const load = () => api.get("/customers").then((r) => setItems(r.data));
  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!form.full_name || !form.email || !form.phone) return toast("All fields are required", "error");
    try {
      await api.post("/customers", form);
      toast("Customer added"); setOpen(false); setForm(empty); load();
    } catch (e) { toast(e.response?.data?.detail || "Error saving customer", "error"); }
  };

  const remove = async (id) => {
    try { await api.delete(`/customers/${id}`); toast("Customer deleted"); load(); }
    catch (e) { toast(e.response?.data?.detail || "Error", "error"); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Customers</h1>
        <button className="btn btn-primary" onClick={() => { setForm(empty); setOpen(true); }}>+ Add Customer</button>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full">
          <thead><tr>
            <th className="th">Name</th><th className="th">Email</th><th className="th">Phone</th><th className="th text-right">Actions</th>
          </tr></thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.id}>
                <td className="td font-medium">{c.full_name}</td>
                <td className="td text-slate-500">{c.email}</td>
                <td className="td">{c.phone}</td>
                <td className="td text-right">
                  <button className="btn btn-danger" onClick={() => remove(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {!items.length && <tr><td className="td text-slate-400" colSpan={4}>No customers yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Customer">
        <div className="space-y-3">
          <input className="input" placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <button className="btn btn-primary w-full" onClick={submit}>Create Customer</button>
        </div>
      </Modal>
    </div>
  );
}
