import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

const config = {
  staff: { title: "Staff profiles", fields: [["name", "Full name"], ["title", "Title / Role"], ["position", "Position / Department"], ["email", "Email", "email"], ["phone", "Phone"], ["linkedin_url", "LinkedIn URL"], ["photo_url", "Photo URL"], ["bio", "Biography", "textarea"]] },
  programs: { title: "Academic programs", fields: [["title", "Program title"], ["slug", "URL slug"], ["award", "Qualification (e.g. Bachelor or Diploma)"], ["duration", "Duration"], ["fees", "Fees (include currency and billing period)", "textarea"], ["entry_requirements", "Entry requirements (one per line)", "textarea"], ["summary", "Summary", "textarea"], ["description", "Description", "textarea"], ["image_url", "Image URL"]] },
  news: { title: "News & announcements", fields: [["title", "Headline"], ["slug", "URL slug"], ["category", "Category"], ["excerpt", "Excerpt", "textarea"], ["body", "Article", "textarea"], ["image_url", "Image URL"], ["published_at", "Publish date", "datetime-local"]] },
  events: { title: "Events", fields: [["title", "Event title"], ["slug", "URL slug"], ["venue", "Venue"], ["starts_at", "Starts", "datetime-local"], ["ends_at", "Ends", "datetime-local"], ["summary", "Summary", "textarea"], ["description", "Description", "textarea"], ["registration_url", "Registration URL"]] },
  media: { title: "Media library", fields: [["title", "Title"], ["media_type", "Type (image or video)"], ["url", "Media URL"], ["thumbnail_url", "Thumbnail URL"], ["alt_text", "Accessible description"]] },
  pages: { title: "Website pages", fields: [["title", "Page title"], ["slug", "Page slug"], ["eyebrow", "Section label"], ["summary", "Main heading", "textarea"], ["body", "Page content", "textarea"], ["image_url", "Feature image URL"]] },
};

export default function ResourcePage({ resource }) {
  const details = config[resource] || config.staff;
  const empty = useMemo(() => Object.fromEntries([...details.fields.map(([key]) => [key, ""]), ["published", false]]), [resource]);
  const [items, setItems] = useState([]); const [editing, setEditing] = useState(null); const [form, setForm] = useState(empty); const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  async function load() { try { setItems(await api(`/${resource}/admin`)); setError(""); } catch (err) { setError(err.message); } }
  useEffect(() => { setEditing(null); setForm(empty); load(); }, [resource]);
  function edit(item) {
    setEditing(item);
    setForm({ ...empty, ...item, ...(resource === "programs" ? { entry_requirements: (item.entry_requirements || []).join("\n") } : {}) });
  }
  async function save(event) {
    event.preventDefault(); setError("");
    const payload = Object.fromEntries(Object.entries(form).filter(([key]) => !["id", "created_at", "updated_at"].includes(key)));
    for (const key of ["email", "phone", "photo_url", "image_url", "thumbnail_url", "venue", "registration_url", "ends_at", "published_at", "linkedin_url"]) if (payload[key] === "") payload[key] = null;
    if (resource === "programs") {
      payload.entry_requirements = payload.entry_requirements.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      payload.featured = Boolean(payload.featured);
    }
    if (resource === "staff" || resource === "media") payload.display_order = Number(payload.display_order || 0);
    const attachment = new FormData(event.currentTarget).get("requirements_pdf");
    setSaving(true);
    try {
      if (resource === "programs" && attachment?.size) {
        const upload = new FormData();
        upload.append("file", attachment);
        payload.requirements_file = (await api("/programs/requirements/upload", { method: "POST", body: upload })).path;
      }
      await api(`/${resource}${editing.id ? `/${editing.id}` : ""}`, { method: editing.id ? "PUT" : "POST", body: JSON.stringify(payload) });
      setEditing(null); setForm(empty); await load();
    }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  async function remove(item) { if (!window.confirm(`Delete “${item.title || item.name}”? This cannot be undone.`)) return; await api(`/${resource}/${item.id}`, { method: "DELETE" }); load(); }
  return <div className="admin-page"><div className="admin-title"><div><p className="eyebrow">Website content</p><h1>{details.title}</h1></div><button className="button" disabled={saving} onClick={() => { setEditing({}); setForm(empty); }}>Add new</button></div>{error && <p className="alert">{error}</p>}<div className="resource-layout"><div className="resource-list">{items.length === 0 && <div className="empty-state">No items yet. Add the first one when you’re ready.</div>}{items.map(item => <article key={item.id}><div><span className={`publish-state ${item.published ? "live" : ""}`}>{item.published ? "Published" : "Draft"}</span><h3>{item.title || item.name}</h3><p>{item.summary || item.excerpt || item.bio || item.media_type || "No description added"}</p></div><div><button disabled={saving} onClick={() => edit(item)}>Edit</button><button className="danger" disabled={saving} onClick={() => remove(item)}>Delete</button></div></article>)}</div>{editing && <form key={editing.id || "new"} className="editor" onSubmit={save}><div className="editor-head"><h2>{editing.id ? "Edit item" : "Add item"}</h2><button type="button" disabled={saving} onClick={() => setEditing(null)}>×</button></div>{details.fields.map(([key, label, type = "text"]) => <label key={key}>{label}{type === "textarea" ? <textarea rows="4" value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} /> : <input type={type} required={["name", "title", "slug", "award", "duration", "url", "media_type", "starts_at"].includes(key)} value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} />}</label>)}{resource === "programs" && <><label>Entry requirements PDF (optional, up to 5 MB)<input type="file" name="requirements_pdf" accept="application/pdf,.pdf" disabled={saving} /></label>{form.requirements_file && <button type="button" disabled={saving} onClick={() => setForm({ ...form, requirements_file: null })}>Remove attached PDF</button>}</>}<label className="check"><input type="checkbox" checked={Boolean(form.published)} onChange={e => setForm({ ...form, published: e.target.checked })} /> Publish on website</label><button className="button" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button></form>}</div></div>;
}
