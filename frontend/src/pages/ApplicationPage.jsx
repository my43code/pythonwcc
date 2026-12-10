import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const initialForm = {
  full_name: "", date_of_birth: "", gender: "", email: "", phone: "",
  address: "", previous_school: "", grade12_gpa: "", program_applied: "",
  personal_statement: "", guardian_name: "", guardian_phone: "", website: "",
};

const eligibility = [
  "Completed Grade 12 or equivalent qualification",
  "Minimum GPA as required by the chosen program",
  "Proficiency in English (spoken and written)",
  "Personal statement or letter of motivation",
  "Mature-age entry available for applicants 20 years and older who have been out of school for 2+ years",
];

const timeline = [
  { label: "Applications open", date: "October 2026", status: "complete" },
  { label: "Early bird deadline", date: "January 2027", status: "active" },
  { label: "Standard deadline", date: "February 2027", status: "" },
  { label: "Offers released", date: "February–March 2027", status: "" },
  { label: "Orientation week", date: "March 2027", status: "" },
  { label: "Classes begin", date: "March 2027", status: "" },
];

export default function ApplicationPage() {
  const [programs, setPrograms] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [busy, setBusy] = useState(false);
  const revealRef = useScrollReveal({ contentKey: `${programs.length}` });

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
      setStatus({ type: "success", message: response.message || "Application submitted successfully! The admissions team will contact you soon." });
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
        Start your journey with a Christ-centred tertiary education. Complete the online form below, download the paper application or contact our admissions team for guidance.
      </p>
      <div className="actions reveal" style={{ transitionDelay: "0.3s" }}>
        <a className="button" href="#apply-form">Apply online</a>
        <Link className="button ghost" to="/programs">Browse programs</Link>
      </div>
    </section>

    {/* ── Steps ── */}
    <section className="section">
      <div className="steps-grid reveal">
        <article className="step-card card-lift"><span className="step-num">01</span><h3>Choose your program</h3><p>Browse our diploma and bachelor programs and check the entry requirements for your chosen field.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.1s" }}><span className="step-num">02</span><h3>Prepare your documents</h3><p>Gather your Grade 12 results, ID, passport photo and personal statement.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.2s" }}><span className="step-num">03</span><h3>Submit your application</h3><p>Apply online below or download and submit a paper form to the admissions office.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.3s" }}><span className="step-num">04</span><h3>Receive your offer</h3><p>The admissions team reviews your application and contacts you with an offer and enrolment details.</p></article>
      </div>
    </section>

    {/* ── Admissions timeline ── */}
    <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Key Dates</p><h2>2027 admissions timeline</h2></div>
      <div className="admissions-timeline reveal">
        {timeline.map((item, index) => <div key={item.label} className={`at-item${item.status === "complete" ? " at-complete" : item.status === "active" ? " at-active" : ""}`} style={{ transitionDelay: `${index * 0.08}s` }}>
          <div className="at-dot" />
          <div className="at-content">
            <strong>{item.date}</strong>
            <span>{item.label}</span>
          </div>
        </div>)}
      </div>
    </section>

    {/* ── Eligibility ── */}
    <section className="section">
      <div className="split">
        <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Eligibility</p><h2>Who can apply?</h2></div>
        <div className="reveal-right">
          <ul className="check-list">
            {eligibility.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
          <p style={{ marginTop: 16, color: "var(--muted)", fontSize: 13 }}>Not sure if you qualify? <Link className="anim-underline" to="/contact" style={{ color: "var(--red)", fontWeight: 700 }}>Contact admissions</Link> and we'll help you find the right pathway.</p>
        </div>
      </div>
    </section>

    {/* ── Downloadable documents ── */}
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

    {/* ── Online application form ── */}
    <section id="apply-form" className="contact-form-section reveal-scale" style={{ padding: "0 max(5vw,calc((100vw - 1160px)/2)) 90px" }}>
      <form onSubmit={submit} className="apply-form">
        <div className="form-heading"><div className="section-line" /><p className="eyebrow">Online Application</p><h2>Apply now</h2><p style={{ color: "var(--muted)", fontSize: 14 }}>Fields marked with * are required. Your information is kept confidential and used only for admissions purposes.</p></div>

        <div className="form-row">
          <label>Full name *<input required minLength="2" value={form.full_name} onChange={e => set("full_name", e.target.value)} placeholder="e.g. John Kila" /></label>
          <label>Date of birth *<input required type="date" value={form.date_of_birth} onChange={e => set("date_of_birth", e.target.value)} /></label>
        </div>
        <div className="form-row">
          <label>Gender *
            <select required value={form.gender} onChange={e => set("gender", e.target.value)}>
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>Phone number *<input required minLength="4" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="e.g. +675 7XXX XXXX" /></label>
        </div>
        <div className="form-row">
          <label>Email address *<input required type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="e.g. john@email.com" /></label>
          <label>Postal / home address<input value={form.address} onChange={e => set("address", e.target.value)} placeholder="e.g. Lot 5, Section 12, Waigani NCD" /></label>
        </div>
        <div className="form-row">
          <label>Previous school / institution<input value={form.previous_school} onChange={e => set("previous_school", e.target.value)} placeholder="e.g. Wardstrip Secondary School" /></label>
          <label>Grade 12 GPA<input value={form.grade12_gpa} onChange={e => set("grade12_gpa", e.target.value)} placeholder="e.g. 2.5" /></label>
        </div>
        <label>Program applying for *
          <select required value={form.program_applied} onChange={e => set("program_applied", e.target.value)}>
            <option value="">Select a program</option>
            {programs.map(p => <option key={p.id} value={p.title}>{p.title} ({p.award})</option>)}
            {!programs.length && <option value="General enquiry">General enquiry</option>}
          </select>
        </label>
        <label>Personal statement<textarea rows="5" value={form.personal_statement} onChange={e => set("personal_statement", e.target.value)} placeholder="Tell us about yourself, your goals and why you want to study at WCC. This helps the admissions team understand your motivation." /></label>
        <div className="form-row">
          <label>Guardian / parent name<input value={form.guardian_name} onChange={e => set("guardian_name", e.target.value)} placeholder="e.g. Mary Kila" /></label>
          <label>Guardian phone<input value={form.guardian_phone} onChange={e => set("guardian_phone", e.target.value)} placeholder="e.g. +675 7XXX XXXX" /></label>
        </div>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={e => set("website", e.target.value)} /></label>

        {status.message && <p className={`form-notice ${status.type}`}>{status.message}</p>}
        <button className="button" disabled={busy}>{busy ? "Submitting…" : "Submit application"}</button>
        <p style={{ marginTop: 12, fontSize: 12, color: "var(--muted)" }}>By submitting this form, you confirm that the information provided is accurate. The WCC admissions team will review your application and contact you within 5–10 business days.</p>
      </form>
    </section>

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Need help?</p>
      <h2>The admissions team is here to guide you.</h2>
      <p className="cta-subtitle">Call us, email us or visit the campus. We're happy to answer your questions.</p>
      <div className="actions">
        <Link className="button cream" to="/contact">Contact admissions</Link>
        <Link className="button outline-light" to="/fees">View fee structure</Link>
        <Link className="button outline-light" to="/programs">Browse programs</Link>
      </div>
    </section>
  </div>;
}
