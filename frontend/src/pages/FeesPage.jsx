import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

export default function FeesPage() {
  const [programs, setPrograms] = useState([]);
  const [documents, setDocuments] = useState([]);
  const revealRef = useScrollReveal();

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
        Transparent, affordable tuition designed for Papua New Guinean families. Download the full fee schedule or view program costs below.
      </p>
    </section>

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
            : <a className="button small" href={apiUrl(`/documents/${doc.id}/download`)} >Download</a>
          }
        </article>)}
      </div>
    </section>}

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
        {programs.filter(p => p.fees_breakdown).map(program => <div key={program.id} className="fee-detail-block reveal" >
          <h3>{program.title}</h3>
          {program.fees_breakdown.split(/\n+/).filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
        </div>)}
      </div>}
    </section>}

    {!documents.length && !programs.length && <section className="section">
      <div className="public-empty">
        <h2>Fee information is being prepared.</h2>
        <p>Fee schedules and program costs published from the admin dashboard will appear here.</p>
      </div>
    </section>}

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <p className="eyebrow">Ready to apply?</p>
      <h2>Take the next step toward your future at WCC.</h2>
      <div className="actions">
        <Link className="button cream" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/contact">Talk to admissions</Link>
      </div>
    </section>
  </div>;
}
