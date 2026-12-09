import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const initialForm = {
  full_name: "", date_of_birth: "", gender: "", email: "", phone: "",
  address: "", previous_school: "", grade12_gpa: "", program_applied: "",
  personal_statement: "", guardian_name: "", guardian_phone: "", website: "",
};

export default function ApplicationPage() {
  const [programs, setPrograms] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [busy, setBusy] = useState(false);
  const revealRef = useScrollReveal();

  useEffect(() => {
    api("/programs").then(setPrograms).catch(() => {});
    api("/documents/category/application").then(setDocuments).catch(() => {});
  }, []);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setStatus({ type: "", message: "" });
    try {
      const response = await api("/applications", { method: "POST", body: JSON.stringify(form) });
      setStatus({ type: "success", message: response.message });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setBusy(false);
    }
  }

  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Admissions</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Apply to Waigani Christian College.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Start your journey with a Christ-centred tertiary education. Complete the online form below or download the application form.
      </p>
    </section>

    <section className="section">
      <div className="info-grid reveal">
        <article><span>Step 01</span><p>Choose your program and review entry requirements.</p></article>
        <article><span>Step 02</span><p>Complete the application form and submit your details.</p></article>
        <article><span>Step 03</span><p>The admissions team reviews and contacts you.</p></article>
      </div>
    </section>

    {documents.length > 0 && <section className="section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Downloads</p><h2>Application documents</h2></div>
      <div className="doc-grid">
        {documents.map((doc, index) => <article key={doc.id} className="doc-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <div className="doc-icon">PDF</div>
          <div>
            <h3>{doc.title}</h3>
            {doc.description && <p>{doc.description}</p>}
          </div>
          {doc.download_url
            ? <a className="button small" href={doc.download_url} target="_blank" rel="noreferrer">Download</a>
            : <a className="button small" href={apiUrl(`/documents/${doc.id}/download`)}>Download</a>
          }
        </article>)}
      </div>
    </section>}

    <section className="contact-form-section reveal-scale" style={{ padding: "0 max(5vw,calc((100vw - 1160px)/2)) 90px" }}>
      <form onSubmit={submit} className="apply-form">
        <div className="form-heading"><div className="section-line" /><p className="eyebrow">Online application</p><h2>Apply now</h2></div>

        <div className="form-row">
          <label>Full name *<input required minLength="2" value={form.full_name} onChange={e => set("full_name", e.target.value)} /></label>
          <label>Date of birth *<input required type="date" value={form.date_of_birth} onChange={e => set("date_of_birth", e.target.value)} /></label>
        </div>
        <div className="form-row">
          <label>Gender *
            <select required value={form.gender} onChange={e => set("gender", e.target.value)}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>Phone number *<input required minLength="4" value={form.phone} onChange={e => set("phone", e.target.value)} /></label>
        </div>
        <div className="form-row">
          <label>Email address *<input required type="email" value={form.email} onChange={e => set("email", e.target.value)} /></label>
          <label>Address<input value={form.address} onChange={e => set("address", e.target.value)} /></label>
        </div>
        <div className="form-row">
          <label>Previous school<input value={form.previous_school} onChange={e => set("previous_school", e.target.value)} /></label>
          <label>Grade 12 GPA<input value={form.grade12_gpa} onChange={e => set("grade12_gpa", e.target.value)} placeholder="e.g. 2.5" /></label>
        </div>
        <label>Program applying for *
          <select required value={form.program_applied} onChange={e => set("program_applied", e.target.value)}>
            <option value="">Select a program</option>
            {programs.map(p => <option key={p.id} value={p.title}>{p.title} ({p.award})</option>)}
            {!programs.length && <option value="General enquiry">General enquiry</option>}
          </select>
        </label>
        <label>Personal statement<textarea rows="4" value={form.personal_statement} onChange={e => set("personal_statement", e.target.value)} placeholder="Tell us about yourself and why you want to study at WCC" /></label>
        <div className="form-row">
          <label>Guardian / parent name<input value={form.guardian_name} onChange={e => set("guardian_name", e.target.value)} /></label>
          <label>Guardian phone<input value={form.guardian_phone} onChange={e => set("guardian_phone", e.target.value)} /></label>
        </div>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={e => set("website", e.target.value)} /></label>

        {status.message && <p className={`form-notice ${status.type}`}>{status.message}</p>}
        <button className="button" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</button>
      </form>
    </section>

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <p className="eyebrow">Need help?</p>
      <h2>The admissions team is here to guide you.</h2>
      <div className="actions">
        <Link className="button cream" to="/contact">Contact admissions</Link>
        <Link className="button outline-light" to="/fees">View fee structure</Link>
      </div>
    </section>
  </div>;
}
