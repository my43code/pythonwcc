import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const eligibility = [
  "Completed Grade 12 or equivalent qualification",
  "Minimum GPA as required by the chosen program",
  "Proficiency in English (spoken and written)",
  "Personal statement or letter of motivation",
  "Mature-age entry available for applicants 20 years and older who have been out of school for 2+ years",
];

const requiredDocs = [
  { icon: "📄", title: "Completed Application Form", desc: "Download and fill in the application form from our downloads section below." },
  { icon: "📊", title: "Grade 12 Results / Academic Transcript", desc: "Certified copy of your Grade 12 results or equivalent academic transcript." },
  { icon: "🪪", title: "National ID or Birth Certificate", desc: "A clear copy of your National ID card or certified birth certificate." },
  { icon: "📸", title: "Passport-Size Photo", desc: "One recent passport-size photograph with a plain background." },
  { icon: "✍️", title: "Personal Statement", desc: "A written statement about your goals, motivation and why you want to study at WCC." },
  { icon: "👨‍👩‍👧", title: "Guardian Consent (if under 18)", desc: "Signed consent form from a parent or legal guardian for applicants under 18." },
];

const timeline = [
  { label: "Applications open", date: "October 2026", status: "complete" },
  { label: "Early bird deadline", date: "January 2027", status: "active" },
  { label: "Standard deadline", date: "February 2027", status: "" },
  { label: "Offers released", date: "February–March 2027", status: "" },
  { label: "Orientation week", date: "March 2027", status: "" },
  { label: "Classes begin", date: "March 2027", status: "" },
];

const EMAIL_ADDRESS = "info@wcc.ac.pg";

export default function ApplicationPage() {
  const [programs, setPrograms] = useState([]);
  const [documents, setDocuments] = useState([]);
  const revealRef = useScrollReveal({ contentKey: `${programs.length}` });

  useEffect(() => {
    api("/programs").then(setPrograms).catch(() => {});
    api("/documents/category/application").then(setDocuments).catch(() => {});
  }, []);

  const emailSubject = encodeURIComponent("WCC Application – [Your Full Name] – [Program Name]");
  const emailBody = encodeURIComponent(
    "Dear WCC Admissions Team,\n\nPlease find attached my application documents for the [Program Name] program.\n\nFull Name: \nPhone: \nProgram: \n\nAttached documents:\n1. Completed application form\n2. Grade 12 results\n3. National ID / Birth certificate\n4. Passport-size photo\n5. Personal statement\n\nThank you.\n\nRegards,\n[Your Name]"
  );

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line-gradient reveal" />
      <p className="eyebrow reveal-left">Admissions</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Apply to Waigani Christian College.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Start your journey with a Christ-centred tertiary education. Download the application form, prepare your documents and email them to our admissions team.
      </p>
      <div className="actions reveal" style={{ transitionDelay: "0.3s" }}>
        <a className="button glow-pulse" href={`mailto:${EMAIL_ADDRESS}?subject=${emailSubject}&body=${emailBody}`}>Email your application</a>
        <Link className="button ghost" to="/programs">Browse programs</Link>
      </div>
    </section>

    {/* ── Steps ── */}
    <section className="section watermark" data-watermark="Apply">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line-gradient" /><p className="eyebrow">How to Apply</p><h2>Four simple steps</h2></div>
      <div className="steps-grid reveal">
        <article className="step-card card-lift"><span className="step-num">01</span><h3>Choose your program</h3><p>Browse our diploma and bachelor programs and check the entry requirements for your chosen field.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.1s" }}><span className="step-num">02</span><h3>Download the form</h3><p>Download the application form from the documents section below and fill it in completely.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.2s" }}><span className="step-num">03</span><h3>Prepare your documents</h3><p>Gather your Grade 12 results, ID, passport photo, personal statement and the completed form.</p></article>
        <article className="step-card card-lift" style={{ transitionDelay: "0.3s" }}><span className="step-num">04</span><h3>Email your application</h3><p>Send all documents as email attachments to <strong>{EMAIL_ADDRESS}</strong>. You will receive a confirmation reply.</p></article>
      </div>
    </section>

    {/* ── Email submission details ── */}
    <section className="section">
      <div className="email-apply-box reveal-scale card-lift">
        <div className="email-apply-icon">📧</div>
        <h2>Submit your application by email</h2>
        <p>Attach all required documents to a single email and send to:</p>
        <a className="email-apply-address" href={`mailto:${EMAIL_ADDRESS}?subject=${emailSubject}&body=${emailBody}`}>{EMAIL_ADDRESS}</a>
        <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 12 }}>Use the subject line: <strong>WCC Application – [Your Full Name] – [Program Name]</strong></p>
        <p style={{ color: "var(--muted)", fontSize: 13 }}>The admissions team will review your documents and respond within 5–10 business days.</p>
        <a className="button" href={`mailto:${EMAIL_ADDRESS}?subject=${emailSubject}&body=${emailBody}`} style={{ marginTop: 20 }}>Open email client</a>
      </div>
    </section>

    {/* ── Required documents ── */}
    <section className="section parallax-bg">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line-gradient" /><p className="eyebrow">Required Documents</p><h2>What to include in your email</h2></div>
      <div className="why-grid">
        {requiredDocs.map((doc, index) => <article key={index} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.08}s` }}>
          <span className="why-icon">{doc.icon}</span>
          <h3>{doc.title}</h3>
          <p>{doc.desc}</p>
        </article>)}
      </div>
    </section>

    {/* ── Admissions timeline ── */}
    <section className="section particles">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line-gradient" /><p className="eyebrow">Key Dates</p><h2>2027 admissions timeline</h2></div>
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
    <section className="section watermark" data-watermark="Eligibility">
      <div className="split">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Eligibility</p><h2>Who can apply?</h2></div>
        <div className="reveal-right">
          <ul className="check-list">
            {eligibility.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
          <p style={{ marginTop: 16, color: "var(--muted)", fontSize: 13 }}>Not sure if you qualify? <Link className="anim-underline" to="/contact" style={{ color: "var(--red)", fontWeight: 700 }}>Contact admissions</Link> and we'll help you find the right pathway.</p>
        </div>
      </div>
    </section>

    {/* ── Available programs ── */}
    <div className="section-separator" aria-hidden="true" />
    {programs.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line-gradient" /><p className="eyebrow">Programs</p><h2>Choose the program for your future</h2></div>
      <div className="why-grid">
        {programs.map((prog, index) => <article key={prog.id} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
          <h3>{prog.title}</h3>
          <p><strong>{prog.award}</strong> · {prog.duration}</p>
          {prog.summary && <p style={{ fontSize: 13, color: "var(--muted)" }}>{prog.summary}</p>}
        </article>)}
      </div>
    </section>}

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
