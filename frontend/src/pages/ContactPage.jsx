import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "", website: "" };

const departments = [
  { icon: "🎓", title: "Admissions", text: "Questions about programs, entry requirements, applications and enrolment.", email: "admissions@wcc.ac.pg" },
  { icon: "💰", title: "Finance Office", text: "Fee payments, instalment plans, receipts and financial enquiries.", email: "finance@wcc.ac.pg" },
  { icon: "🏫", title: "Academic Office", text: "Course registration, timetables, grades, transcripts and academic support.", email: "academic@wcc.ac.pg" },
  { icon: "📋", title: "General Enquiries", text: "Campus visits, partnerships, media requests and all other questions.", email: "info@wcc.ac.pg" },
];

const hours = [
  ["Monday – Friday", "8:00 AM – 4:30 PM"],
  ["Saturday", "8:00 AM – 12:00 PM"],
  ["Sunday", "Closed (Chapel services only)"],
];

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [staff, setStaff] = useState([]);
  const revealRef = useScrollReveal();

  useEffect(() => {
    api("/staff").then(data => setStaff(data.slice(0, 3))).catch(() => {});
  }, []);

  async function submit(event) {
    event.preventDefault(); setBusy(true); setStatus({ type: "", message: "" });
    try { const response = await api("/contact", { method: "POST", body: JSON.stringify(form) }); setStatus({ type: "success", message: response.message || "Thank you! Your enquiry has been received. We'll get back to you within 2 business days." }); setForm(initialForm); }
    catch (error) { setStatus({ type: "error", message: error.message }); } finally { setBusy(false); }
  }

  return <div className="contact-page" ref={revealRef}>
    <section className="contact-intro">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Contact Us</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>We're ready to help with your next step.</h1>
      <p className="reveal-left" style={{ transitionDelay: "0.2s" }}>Whether you're a prospective student, a parent, a church partner or a community member, the WCC team is here to assist. Reach out by phone, email or visit us on campus.</p>
      <div className="contact-details">
        <a href="tel:+6753424899" className="reveal card-lift" style={{ transitionDelay: "0.1s" }}><strong>Call</strong><span>+675 342 4899 / 342 4905</span></a>
        <a href="mailto:info@wcc.ac.pg" className="reveal card-lift" style={{ transitionDelay: "0.2s" }}><strong>Email</strong><span>info@wcc.ac.pg</span></a>
        <div className="reveal card-lift" style={{ transitionDelay: "0.3s" }}><strong>Visit</strong><span>Waigani, Port Moresby, NCD, Papua New Guinea</span></div>
      </div>
    </section>

    {/* ── Office hours ── */}
    <section className="section">
      <div className="split">
        <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Office Hours</p><h2>When to visit or call</h2></div>
        <div className="reveal-right">
          <div className="hours-table">
            {hours.map(([day, time]) => <div key={day} className="hours-row"><span>{day}</span><strong>{time}</strong></div>)}
          </div>
          <p style={{ marginTop: 16, color: "var(--muted)", fontSize: 13 }}>The campus is closed on public holidays. During semester breaks, office hours may be reduced — call ahead to confirm.</p>
        </div>
      </div>
    </section>

    {/* ── Department contacts ── */}
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Departments</p><h2>Contact the right team</h2></div>
      <div className="why-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {departments.map((dept, index) => <article key={dept.title} className="why-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="why-icon">{dept.icon}</span>
          <h3>{dept.title}</h3>
          <p>{dept.text}</p>
          <a className="anim-underline" href={`mailto:${dept.email}`} style={{ marginTop: 8, display: "inline-block", color: "var(--red)", fontWeight: 700, fontSize: 13 }}>{dept.email}</a>
        </article>)}
      </div>
    </section>

    {/* ── Enquiry form ── */}
    <section className="contact-form-section reveal-scale">
      <form onSubmit={submit}>
        <div className="form-heading"><div className="section-line" /><p className="eyebrow">Send an enquiry</p><h2>How can we help?</h2><p style={{ color: "var(--muted)", fontSize: 14 }}>Fill in the form below and we'll respond within 2 business days.</p></div>
        <div className="form-row"><label>Full name *<input required minLength="2" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="e.g. Mary Waim" /></label><label>Email address *<input required type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="e.g. mary@email.com" /></label></div>
        <div className="form-row"><label>Phone number<input value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} placeholder="e.g. +675 7XXX XXXX" /></label><label>Subject *<input required minLength="2" value={form.subject} onChange={event => setForm({ ...form, subject: event.target.value })} placeholder="e.g. Admissions enquiry for 2027" /></label></div>
        <label>Message *<textarea required minLength="10" rows="6" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} placeholder="Tell us how we can help you…" /></label>
        <label className="honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={event => setForm({ ...form, website: event.target.value })} /></label>
        {status.message && <p className={`form-notice ${status.type}`}>{status.message}</p>}
        <button className="button" disabled={busy}>{busy ? "Sending…" : "Send enquiry"}</button>
      </form>
    </section>

    {/* ── Key contacts preview ── */}
    {staff.length > 0 && <section className="section" style={{ background: "#f7f7f7" }}>
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Key Contacts</p><h2>People who can help</h2></div>
      <div className="staff-preview-grid">
        {staff.map((person, index) => <article key={person.id} className="staff-preview-card reveal card-lift" style={{ transitionDelay: `${index * 0.12}s` }}>
          <div className="staff-preview-photo img-zoom">
            {person.photo_url ? <img src={person.photo_url} alt={person.name} /> : <span>{person.name.split(" ").map(p => p[0]).slice(0, 2).join("")}</span>}
          </div>
          <div className="staff-preview-info">
            <strong>{person.name}</strong>
            <span>{person.title}</span>
            {person.email && <a className="anim-underline" href={`mailto:${person.email}`} style={{ color: "var(--red)", fontSize: 12, fontWeight: 700 }}>{person.email}</a>}
          </div>
        </article>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost" to="/leadership">View full team →</Link></div>
    </section>}

    {/* ── Map ── */}
    <section className="map-section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Find Us</p><h2>Visit our Port Moresby campus.</h2><p>Waigani Christian College is located in Waigani, NCD. Use the map for directions. We're accessible by public transport and have on-campus parking available.</p></div>
      <iframe title="Google Map showing Waigani Christian College" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Waigani%20Christian%20College%2C%20Port%20Moresby%2C%20Papua%20New%20Guinea&output=embed" />
    </section>

    {/* ── CTA ── */}
    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Ready to start?</p>
      <h2>Your future at WCC begins with a conversation.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/programs">Explore programs</Link>
      </div>
    </section>
  </div>;
}
