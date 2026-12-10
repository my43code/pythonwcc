import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const paymentInfo = [
  { icon: "💳", title: "Instalment Plans", text: "Fees can be paid in structured instalments each semester. Speak with the finance office to set up a payment schedule that works for your family." },
  { icon: "🏦", title: "Bank Transfer", text: "Pay directly into the WCC bank account. Contact the finance office for account details and reference numbers." },
  { icon: "💵", title: "Cash Payment", text: "Fees can be paid in person at the WCC finance office during business hours. Always collect an official receipt." },
];

const feesFaq = [
  { q: "Are there any hidden fees?", a: "No. The published fee covers tuition, library access and standard examination costs. Additional costs like textbooks, uniforms and field trips are listed separately where applicable." },
  { q: "Can I pay fees in instalments?", a: "Yes. WCC offers structured instalment plans each semester. Contact the finance office to arrange a schedule that suits your family's budget." },
  { q: "What happens if I can't pay on time?", a: "Please speak with the finance office as early as possible. We work with students and families to find solutions, including adjusted payment plans." },
  { q: "Do fees change each year?", a: "Fee schedules are reviewed annually. Any changes are communicated well in advance and published on this page. Current students are given notice before any adjustment." },
  { q: "Are there scholarships available?", a: "WCC is developing scholarship and bursary programs. Check this page or contact admissions for the latest information on financial assistance." },
];

export default function FeesPage() {
  const [programs, setPrograms] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);
  const revealRef = useScrollReveal({ contentKey: `${programs.length}-${documents.length}` });

  useEffect(() => {
    api("/programs").then(setPrograms).catch(() => {});
    api("/documents/category/fees").then(setDocuments).catch(() => {});
  }, []);

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Fee Structure</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Invest in your future with WCC.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Transparent, affordable tuition designed for Papua New Guinean families. We believe quality tertiary education should be accessible — no hidden costs, no surprises.
      </p>
      <div className="actions reveal" style={{ transitionDelay: "0.3s" }}>
        <Link className="button" to="/apply">Apply now</Link>
        <Link className="button ghost" to="/contact">Talk to finance office</Link>
      </div>
    </section>

    {/* ── Info strip ── */}
    <section className="section">
      <div className="info-grid reveal">
        <article className="card-lift"><span>Transparent</span><p>All fees are published and clearly structured per semester with no hidden charges.</p></article>
        <article className="card-lift"><span>Affordable</span><p>Tuition is designed for PNG families with flexible instalment payment options.</p></article>
        <article className="card-lift"><span>Value</span><p>Your fees cover tuition, library access, examinations and an internationally recognised qualification.</p></article>
      </div>
    </section>

    {/* ── Downloadable documents ── */}
    {documents.length > 0 && <section className="section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Downloads</p><h2>Fee schedule documents</h2></div>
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

    {/* ── Fee table ── */}
    {programs.length > 0 && <section className="section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Program fees</p><h2>Tuition by program</h2></div>
      <div className="fee-table-wrap reveal">
        <table className="fee-table">
          <thead><tr><th>Program</th><th>Award</th><th>Duration</th><th>Fees</th></tr></thead>
          <tbody>
            {programs.map(program => <tr key={program.id}>
              <td><strong>{program.title}</strong></td>
              <td>{program.award}</td>
              <td>{program.duration}</td>
              <td>{program.fees || "Contact admissions"}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
      {programs.some(p => p.fees_breakdown) && <div className="fee-details">
        {programs.filter(p => p.fees_breakdown).map(program => <div key={program.id} className="fee-detail-block reveal">
          <h3>{program.title}</h3>
          {program.fees_breakdown.split(/\n+/).filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
        </div>)}
      </div>}
    </section>}

    {/* ── Payment methods ── */}
    <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Payment Options</p><h2>How to pay your fees</h2></div>
      <div className="why-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {paymentInfo.map((item, index) => <article key={item.title} className="why-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="why-icon">{item.icon}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
    </section>

    {/* ── Fees FAQ ── */}
    <section className="section faq-section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Common Questions</p><h2>Fees & payment FAQ</h2></div>
      <div className="faq-list">
        {feesFaq.map((item, index) => <div key={index} className={`faq-item reveal${openFaq === index ? " faq-open" : ""}`} style={{ transitionDelay: `${index * 0.08}s` }}>
          <button type="button" className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
            <span>{item.q}</span>
            <span className="faq-toggle" aria-hidden="true">{openFaq === index ? "−" : "+"}</span>
          </button>
          <div className="faq-answer"><p>{item.a}</p></div>
        </div>)}
      </div>
    </section>

    {/* ── Empty state ── */}
    {!documents.length && !programs.length && <section className="section">
      <div className="public-empty">
        <h2>Fee information is being prepared.</h2>
        <p>Fee schedules and program costs published from the admin dashboard will appear here.</p>
      </div>
    </section>}

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Ready to apply?</p>
      <h2>Take the next step toward your future at WCC.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/contact">Talk to admissions</Link>
      </div>
    </section>
  </div>;
}
