import { useState } from "react";
import { api } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "", website: "" };

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [busy, setBusy] = useState(false);
  const revealRef = useScrollReveal();

  async function submit(event) {
    event.preventDefault(); setBusy(true); setStatus({ type: "", message: "" });
    try { const response = await api("/contact", { method: "POST", body: JSON.stringify(form) }); setStatus({ type: "success", message: response.message }); setForm(initialForm); }
    catch (error) { setStatus({ type: "error", message: error.message }); } finally { setBusy(false); }
  }

  return <div className="contact-page" ref={revealRef}>
    <section className="contact-intro">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Contact Us</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>We're ready to help with your next step.</h1>
      <p className="reveal-left" style={{ transitionDelay: "0.2s" }}>Ask about programs, entry requirements, applications or campus life. Your enquiry will be available to authorised staff in the admin dashboard.</p>
      <div className="contact-details">
        <a href="tel:+6753424899" className="reveal card-lift" style={{ transitionDelay: "0.1s" }}><strong>Call</strong><span>+675 342 4899 / 342 4905</span></a>
        <a href="mailto:info@wcc.ac.pg" className="reveal card-lift" style={{ transitionDelay: "0.2s" }}><strong>Email</strong><span>info@wcc.ac.pg</span></a>
        <div className="reveal card-lift" style={{ transitionDelay: "0.3s" }}><strong>Visit</strong><span>Waigani, Port Moresby, Papua New Guinea</span></div>
      </div>
    </section>
    <section className="contact-form-section reveal-scale">
      <form onSubmit={submit}>
        <div className="form-heading"><div className="section-line" /><p className="eyebrow">Send an enquiry</p><h2>How can we help?</h2></div>
        <div className="form-row"><label>Full name<input required minLength="2" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label><label>Email address<input required type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} /></label></div>
        <div className="form-row"><label>Phone number<input value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} /></label><label>Subject<input required minLength="2" value={form.subject} onChange={event => setForm({ ...form, subject: event.target.value })} /></label></div>
        <label>Message<textarea required minLength="10" rows="6" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} /></label>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={event => setForm({ ...form, website: event.target.value })} /></label>
        {status.message && <p className={`form-notice ${status.type}`}>{status.message}</p>}
        <button className="button" disabled={busy}>{busy ? "Sending…" : "Send enquiry"}</button>
      </form>
    </section>
    <section className="map-section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Find Us</p><h2>Visit our Port Moresby campus.</h2><p>Use the map for directions to Waigani Christian College.</p></div>
      <iframe title="Google Map showing Waigani Christian College" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Waigani%20Christian%20College%2C%20Port%20Moresby%2C%20Papua%20New%20Guinea&output=embed" />
    </section>
  </div>;
}
