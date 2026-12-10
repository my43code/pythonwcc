import { useEffect, useMemo, useRef, useState } from "react";
import { api, uploadImage, uploadDocument } from "../services/api";

const config = {
  staff: { title: "Staff profiles", fields: [["name", "Full name"], ["title", "Title / Role"], ["position", "Position / Department"], ["email", "Email", "email"], ["phone", "Phone"], ["linkedin_url", "LinkedIn URL"], ["photo_url", "Photo URL", "image"], ["bio", "Biography", "textarea"]] },
  programs: { title: "Academic programs", fields: [["title", "Program title"], ["slug", "URL slug"], ["award", "Qualification (e.g. Bachelor or Diploma)"], ["duration", "Duration"], ["fees", "Fees (include currency and billing period)"], ["fees_breakdown", "Fees breakdown (line by line)", "textarea"], ["entry_requirements", "Entry requirements (one per line)", "textarea"], ["summary", "Summary", "textarea"], ["description", "Description", "textarea"], ["image_url", "Program image", "image"]] },
  news: { title: "News & announcements", fields: [["title", "Headline"], ["slug", "URL slug"], ["author_name", "Author name"], ["category", "Category"], ["excerpt", "Excerpt", "textarea"], ["body", "Article", "textarea"], ["image_url", "Cover image", "image"], ["image2_url", "Second image (optional)", "image"], ["video_url", "Video URL (YouTube or embed link)"], ["published_at", "Publish date", "datetime-local"]] },
  events: { title: "Events", fields: [["title", "Event title"], ["slug", "URL slug"], ["venue", "Venue"], ["starts_at", "Starts", "datetime-local"], ["ends_at", "Ends", "datetime-local"], ["summary", "Summary", "textarea"], ["description", "Description", "textarea"], ["image_url", "Event image", "image"], ["registration_url", "Registration URL"]] },
  media: { title: "Media library", fields: [["title", "Title"], ["media_type", "Type (image or video)"], ["url", "Media URL", "image"], ["thumbnail_url", "Thumbnail URL", "image"], ["alt_text", "Accessible description"]] },
  pages: { title: "Website pages", fields: [["title", "Page title"], ["slug", "Page slug"], ["eyebrow", "Section label"], ["summary", "Main heading", "textarea"], ["body", "Page content", "textarea"], ["image_url", "Feature image", "image"]] },
  slides: { title: "Hero slides", fields: [["eyebrow", "Eyebrow label"], ["heading", "Main heading"], ["description", "Description"], ["image_url", "Slide background image", "image"], ["button_text", "Button 1 text"], ["button_url", "Button 1 URL"], ["button2_text", "Button 2 text"], ["button2_url", "Button 2 URL"], ["display_order", "Display order", "number"]] },
  documents: { title: "Documents & downloads", fields: [["title", "Document title"], ["slug", "URL slug"], ["category", "Category (fees / application / prospectus / policy / general)"], ["description", "Description", "textarea"], ["file_path", "File path (auto-filled on upload)"], ["file_type", "File type"], ["display_order", "Display order", "number"]] },
  testimonials: { title: "Testimonials", fields: [["name", "Person name"], ["role", "Role (e.g. Student, Diploma in IT)"], ["quote", "Quote text", "textarea"], ["photo_url", "Photo", "image"], ["display_order", "Display order", "number"]] },
  banners: { title: "Banners & posters", fields: [["title", "Banner title"], ["image_url", "Banner image", "image"], ["link_url", "Link URL (optional)"], ["placement", "Placement (homepage / sidebar / popup / all)"], ["starts_at", "Visible from", "datetime-local"], ["ends_at", "Visible until", "datetime-local"], ["display_order", "Display order", "number"]] },
  sections: { title: "Page sections", fields: [["page_slug", "Page", "select", ["home", "overview", "vision-mission", "history", "director-message", "admissions", "e-learning", "facilities", "alumni"]], ["section_type", "Section type", "select", ["card", "timeline", "step", "requirement", "date", "goal", "feature", "facility", "cta"]], ["title", "Title"], ["subtitle", "Subtitle / Year / Eyebrow"], ["content", "Content / Description", "textarea"], ["image_url", "Image", "image"], ["icon", "Icon (emoji or step number)"], ["link_url", "Link URL"], ["link_label", "Link label"], ["display_order", "Display order", "number"]] },
};

function ImageUploadButton({ onUploaded, disabled }) {
  const ref = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadImage(file);
      onUploaded(result.url);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return <>
    <input ref={ref} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} disabled={disabled || uploading} />
    <button type="button" className="upload-btn" disabled={disabled || uploading} onClick={() => ref.current?.click()}>
      {uploading ? "Uploading…" : "Upload image"}
    </button>
  </>;
}

function DocumentUploadButton({ onUploaded, disabled }) {
  const ref = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadDocument(file);
      onUploaded(result.path);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return <>
    <input ref={ref} type="file" accept="application/pdf,.pdf" onChange={handleFile} style={{ display: "none" }} disabled={disabled || uploading} />
    <button type="button" className="upload-btn" disabled={disabled || uploading} onClick={() => ref.current?.click()}>
      {uploading ? "Uploading…" : "Upload PDF"}
    </button>
  </>;
}

export default function ResourcePage({ resource }) {
  const details = config[resource] || config.staff;
  const empty = useMemo(() => Object.fromEntries([...details.fields.map(([key]) => [key, ""]), ["published", false]]), [resource]);
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const apiPath = resource === "sections" ? "/page-sections" : `/${resource}`;

  async function load() {
    try { setItems(await api(`${apiPath}/admin`)); setError(""); }
    catch (err) { setError(err.message); }
  }

  useEffect(() => { setEditing(null); setForm(empty); load(); }, [resource]);

  function edit(item) {
    setEditing(item);
    setForm({
      ...empty, ...item,
      ...(resource === "programs" ? { entry_requirements: (item.entry_requirements || []).join("\n") } : {}),
    });
  }

  async function save(event) {
    event.preventDefault();
    setError("");
    const payload = Object.fromEntries(Object.entries(form).filter(([key]) => !["id", "created_at", "updated_at"].includes(key)));
    const nullableFields = resource === "sections"
      ? ["image_url"]
      : ["email", "phone", "photo_url", "image_url", "image2_url", "video_url", "thumbnail_url", "venue", "registration_url", "ends_at", "published_at", "linkedin_url", "starts_at", "link_url", "file_path", "documents_url"];
    for (const key of nullableFields) {
      if (payload[key] === "") payload[key] = null;
    }
    if (resource === "programs") {
      payload.entry_requirements = payload.entry_requirements.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      payload.featured = Boolean(payload.featured);
    }
    if (["staff", "media", "slides", "documents", "testimonials", "banners", "sections"].includes(resource)) {
      payload.display_order = Number(payload.display_order || 0);
    }
    if (resource === "documents") {
      payload.file_size = Number(payload.file_size || 0);
    }
    const attachment = new FormData(event.currentTarget).get("requirements_pdf");
    setSaving(true);
    try {
      if (resource === "programs" && attachment?.size) {
        const upload = new FormData();
        upload.append("file", attachment);
        payload.requirements_file = (await api("/programs/requirements/upload", { method: "POST", body: upload })).path;
      }
      await api(`${apiPath}${editing.id ? `/${editing.id}` : ""}`, { method: editing.id ? "PUT" : "POST", body: JSON.stringify(payload) });
      setEditing(null);
      setForm(empty);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title || item.name || item.heading}"? This cannot be undone.`)) return;
    await api(`${apiPath}/${item.id}`, { method: "DELETE" });
    load();
  }

  return <div className="admin-page">
    <div className="admin-title">
      <div><p className="eyebrow">Website content</p><h1>{details.title}</h1></div>
      <button className="button" disabled={saving} onClick={() => { setEditing({}); setForm(empty); }}>Add new</button>
    </div>
    {error && <p className="alert">{error}</p>}
    <div className="resource-layout">
      <div className="resource-list">
        {items.length === 0 && <div className="empty-state">No items yet. Add the first one when you're ready.</div>}
        {items.map(item => <article key={item.id}>
          <div>
            <span className={`publish-state ${item.published ? "live" : ""}`}>{item.published ? "Published" : "Draft"}</span>
            <h3>{item.title || item.name || item.heading || item.full_name || "Untitled"}</h3>
            <p>{item.summary || item.excerpt || item.bio || item.quote || item.media_type || item.category || item.description || "No description"}</p>
          </div>
          <div>
            <button disabled={saving} onClick={() => edit(item)}>Edit</button>
            <button className="danger" disabled={saving} onClick={() => remove(item)}>Delete</button>
          </div>
        </article>)}
      </div>

      {editing && <form key={editing.id || "new"} className="editor" onSubmit={save}>
        <div className="editor-head">
          <h2>{editing.id ? "Edit item" : "Add item"}</h2>
          <button type="button" disabled={saving} onClick={() => setEditing(null)}>×</button>
        </div>

        {details.fields.map(([key, label, type = "text", options]) => <label key={key}>
          {label}
          {type === "textarea"
            ? <textarea rows="4" value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} />
            : type === "image"
              ? <div className="image-field">
                  <input type="text" value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder="Paste URL or upload" />
                  <ImageUploadButton disabled={saving} onUploaded={url => setForm(prev => ({ ...prev, [key]: url }))} />
                  {form[key] && <img className="upload-preview" src={form[key]} alt="Preview" />}
                </div>
              : type === "select" && options
                ? <select value={form[key] || ""} onChange={e => setForm({ ...form, [key]: e.target.value })}>
                    <option value="">Select…</option>
                    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                : <input
                    type={type}
                    required={["name", "title", "slug", "award", "duration", "url", "media_type", "starts_at", "heading", "quote", "image_url"].includes(key) && resource !== "slides" && resource !== "sections"}
                    value={form[key] || ""}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                  />
          }
        </label>)}

        {resource === "programs" && <>
          <label>Entry requirements PDF (optional, up to 5 MB)
            <input type="file" name="requirements_pdf" accept="application/pdf,.pdf" disabled={saving} />
          </label>
          {form.requirements_file && <button type="button" disabled={saving} onClick={() => setForm({ ...form, requirements_file: null })}>Remove attached PDF</button>}
        </>}

        {resource === "documents" && <div>
          <DocumentUploadButton disabled={saving} onUploaded={path => setForm(prev => ({ ...prev, file_path: path }))} />
          {form.file_path && <p style={{ fontSize: 12, color: "var(--muted)" }}>File: {form.file_path}</p>}
        </div>}

        <label className="check">
          <input type="checkbox" checked={Boolean(form.published)} onChange={e => setForm({ ...form, published: e.target.checked })} /> Publish on website
        </label>
        <button className="button" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
      </form>}
    </div>
  </div>;
}
