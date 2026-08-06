import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function ContactInboxPage() {
  const [items, setItems] = useState([]); const [error, setError] = useState("");
  async function load() { try { setItems(await api("/contact/admin")); setError(""); } catch (err) { setError(err.message); } }
  useEffect(() => { load(); }, []);
  async function setStatus(id, status) { await api(`/contact/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); load(); }
  async function remove(item) { if (!window.confirm(`Delete the enquiry from ${item.name}?`)) return; await api(`/contact/${item.id}`, { method: "DELETE" }); load(); }
  return <div className="admin-page"><p className="eyebrow">Contact form</p><h1>Enquiries</h1><p className="admin-intro">Messages sent through the public Contact Us page.</p>{error && <p className="alert">{error}</p>}<div className="inquiry-list">{items.length ? items.map(item => <article key={item.id} className={item.status === "new" ? "new" : ""}><div className="inquiry-head"><div><span>{item.status}</span><h2>{item.subject}</h2><p>{item.name} · <a href={`mailto:${item.email}`}>{item.email}</a>{item.phone ? ` · ${item.phone}` : ""}</p></div><time>{new Date(item.created_at).toLocaleString()}</time></div><p className="inquiry-message">{item.message}</p><div className="inquiry-actions"><select value={item.status} onChange={event => setStatus(item.id, event.target.value)}><option value="new">New</option><option value="read">Read</option><option value="replied">Replied</option><option value="archived">Archived</option></select><a className="button small" href={`mailto:${item.email}?subject=Re: ${encodeURIComponent(item.subject)}`}>Reply by email</a><button className="danger" onClick={() => remove(item)}>Delete</button></div></article>) : <div className="empty-state">No enquiries have been received.</div>}</div></div>;
}
