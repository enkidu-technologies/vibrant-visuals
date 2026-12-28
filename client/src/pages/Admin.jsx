import { useCallback, useEffect, useState } from "react";
import { LogOut, RefreshCw, Inbox } from "lucide-react";

const api = import.meta.env.VITE_API_URL || "http://localhost:5000";
const inputClass = "h-12 rounded-xl border border-border bg-background px-4 outline-none focus:border-primary";

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "The request could not be completed.");
  return data;
}

export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem("adminToken") || "");
  const [inquiries, setInquiries] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(() => Boolean(sessionStorage.getItem("adminToken")));

  const load = useCallback(async () => {
    setBusy(true); setError("");
    try {
      const response = await fetch(`${api}/api/admin/inquiries`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await readJson(response);
      setInquiries(data);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }, [token]);

  useEffect(() => {
    if (!token) return undefined;

    let cancelled = false;
    fetch(`${api}/api/admin/inquiries`, { headers: { Authorization: `Bearer ${token}` } })
      .then(readJson)
      .then((data) => { if (!cancelled) setInquiries(data); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setBusy(false); });

    return () => { cancelled = true; };
  }, [token]);

  async function login(event) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch(`${api}/api/admin/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      const data = await readJson(response);
      sessionStorage.setItem("adminToken", data.token); setToken(data.token); setPassword("");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function updateStatus(id, status) {
    try {
      const response = await fetch(`${api}/api/admin/inquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ status }) });
      const data = await readJson(response);
      setInquiries((items) => items.map((item) => item._id === id ? data : item));
    } catch (err) { setError(err.message); }
  }

  function logout() { sessionStorage.removeItem("adminToken"); setToken(""); setInquiries([]); }

  return <main className="min-h-screen bg-background px-5 py-12 sm:px-8">
    <div className="mx-auto max-w-6xl">
      {!token ? <section className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-white p-8 shadow-xl shadow-primary/5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Vibrant Visuals</span><h1 className="mt-3 text-3xl font-bold text-heading">Admin sign in</h1>
        <form onSubmit={login} className="mt-7 grid gap-5"><label className="grid gap-2 text-sm font-semibold text-heading">Email<input className={inputClass} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label><label className="grid gap-2 text-sm font-semibold text-heading">Password<input className={inputClass} type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}<button disabled={busy} className="rounded-xl bg-primary px-5 py-3 font-bold text-white disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button></form>
      </section> : <>
        <div className="flex flex-wrap items-center justify-between gap-4"><div><span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Admin dashboard</span><h1 className="mt-2 text-4xl font-bold text-heading">Contact inquiries</h1><p className="mt-2 text-body">{inquiries.length} message{inquiries.length === 1 ? "" : "s"}</p></div><div className="flex gap-3"><button onClick={load} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-heading"><RefreshCw size={16} /> Refresh</button><button onClick={logout} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white"><LogOut size={16} /> Sign out</button></div></div>
        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {!inquiries.length && !busy ? <div className="mt-10 rounded-3xl border border-border bg-white p-12 text-center"><Inbox className="mx-auto text-primary" size={32} /><h2 className="mt-4 font-bold text-heading">No inquiries yet</h2></div> : <div className="mt-8 grid gap-5">{inquiries.map((item) => <article key={item._id} className="rounded-2xl border border-border bg-white p-6 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-xl font-bold text-heading">{item.subject}</h2><p className="mt-1 text-sm text-body">{item.name} · <a className="text-primary underline" href={`mailto:${item.email}`}>{item.email}</a></p></div><div className="grid gap-2 text-right"><time className="text-xs text-body">{new Date(item.createdAt).toLocaleString()}</time><select aria-label={`Status for ${item.subject}`} value={item.status} onChange={(e) => updateStatus(item._id, e.target.value)} className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold capitalize text-heading"><option value="new">New</option><option value="read">Read</option><option value="replied">Replied</option></select></div></div><p className="mt-5 whitespace-pre-wrap leading-7 text-body">{item.message}</p></article>)}</div>}
      </>}
    </div>
  </main>;
}
