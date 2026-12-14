import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const awardLabels = { all: "All Programs", Diploma: "Diploma", Bachelor: "Bachelor", Certificate: "Certificate" };

export default function ProgramsPage() {
  const [programs, setPrograms] = useState(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [awardFilter, setAwardFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);

  const awards = programs ? ["all", ...new Set(programs.map(p => p.award).filter(Boolean))] : ["all"];
  const matches = programs?.filter(program => {
    const matchesSearch = [program.title, program.award, program.summary, program.description].join(" ").toLowerCase().includes(query.trim().toLowerCase());
    const matchesAward = awardFilter === "all" || program.award === awardFilter;
    return matchesSearch && matchesAward;
  });
  const revealRef = useScrollReveal({ contentKey: `${matches?.map(p => p.id).join(",")}-${awardFilter}` });

  useEffect(() => { api("/programs").then(setPrograms).catch(() => setFailed(true)); }, []);

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Academic Programs</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Find the path that fits your calling.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Every program at WCC combines classroom learning, practical experience and service to community. Our programs are delivered through the Philippine Christian University partnership and are designed for Papua New Guinea's professional needs.
      </p>
      <div className="actions reveal" style={{ transitionDelay: "0.3s" }}>
        <Link className="button" to="/apply">Apply now</Link>
        <Link className="button ghost" to="/fees">View fee structure</Link>
      </div>
    </section>

    {/* ── Info strip ── */}
    <section className="section">
      <div className="info-grid reveal">
        <article className="card-lift"><span>01</span><p>Choose a diploma or bachelor program aligned with your goals.</p></article>
        <article className="card-lift"><span>02</span><p>Study in Port Moresby with internationally qualified lecturers.</p></article>
        <article className="card-lift"><span>03</span><p>Graduate with a PCU-issued qualification recognised beyond PNG.</p></article>
      </div>
    </section>

    {/* ── Filter + Search ── */}
    <section className="section programs-filter-section">
      {programs?.length > 0 && <>
        <div className="programs-toolbar reveal">
          <div className="programs-tabs">
            {awards.map(a => <button key={a} type="button" className={awardFilter === a ? "active" : ""} onClick={() => setAwardFilter(a)}>{awardLabels[a] || a}</button>)}
          </div>
          <label className="programs-search-label">
            <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search programs…" />
          </label>
        </div>
        <p className="programs-count reveal">{matches.length} program{matches.length !== 1 ? "s" : ""}{awardFilter !== "all" ? ` in ${awardFilter}` : ""}{query ? ` matching "${query}"` : ""}</p>
      </>}
    </section>

    {/* ── Program cards ── */}
    <section className="section programs-list-section" style={{ paddingTop: 0 }}>
      {failed && <div className="public-empty"><h2>Programs are temporarily unavailable.</h2><p>Please try again later.</p></div>}
      {!failed && !programs && <div className="content-loading">Loading programs…</div>}
      {programs?.length === 0 && <div className="public-empty"><h2>No programs published yet.</h2><p>Programs added from the admin dashboard will appear here.</p></div>}
      {programs?.length > 0 && matches.length === 0 && <div className="public-empty compact"><p>No programs match your search. Try a different keyword or filter.</p></div>}

      <div className="programs-card-grid">
        {matches?.map((program, index) => <article key={program.id} className={`program-card reveal card-lift${expanded === program.id ? " program-expanded" : ""}`} style={{ transitionDelay: `${index * 0.08}s` }}>
          {program.image_url && <div className="program-card-image img-zoom"><img src={program.image_url} alt={program.title} loading="lazy" /></div>}
          <div className="program-card-body">
            <span className="program-award-badge">{program.award}</span>
            <h2>{program.title}</h2>
            <p className="program-summary">{program.summary}</p>
            <div className="program-meta">
              <span>{"⏱"} {program.duration}</span>
              {program.fees && <span>{"💰"} {program.fees}</span>}
            </div>
            {expanded === program.id && <div className="program-detail">
              {program.description && <div className="program-description">{program.description.split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>}
              {program.fees_breakdown && <div className="program-fees-detail">
                <h3>Fees breakdown</h3>
                {program.fees_breakdown.split(/\n+/).filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
              </div>}
              {program.entry_requirements?.length > 0 && <div className="program-requirements">
                <h3>Entry requirements</h3>
                <ul>{program.entry_requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
              </div>}
              {program.requirements_file && <a className="button small" href={`${(import.meta.env.VITE_SUPABASE_URL || "https://raqxmodibyhbhsaneklr.supabase.co")}/storage/v1/object/public/program-requirements/${program.requirements_file}`} target="_blank" rel="noreferrer" style={{ marginTop: 12 }}>Download requirements PDF</a>}
              <div className="program-actions">
                <Link className="button" to="/apply">Apply for this program</Link>
                <Link className="button ghost" to="/fees">View fee details</Link>
              </div>
            </div>}
            <button type="button" className="program-toggle anim-underline" onClick={() => setExpanded(expanded === program.id ? null : program.id)}>
              {expanded === program.id ? "Show less ↑" : "View full details →"}
            </button>
          </div>
        </article>)}
      </div>
    </section>

    {/* ── Partnership strip ── */}
    <section className="section partnership-section reveal-scale">
      <div className="partnership-card">
        <div>
          <p className="eyebrow" style={{ color: "var(--yellow)" }}>International Partnership</p>
          <h2>Philippine Christian University</h2>
          <p>All WCC programs are delivered through our partnership with PCU, a recognised university with decades of experience in Christ-centred higher education. Your diploma or degree is issued by PCU and carries international recognition.</p>
        </div>
        <div className="partnership-highlights">
          <div><strong>Est. 1946</strong><span>PCU founded in Manila</span></div>
          <div><strong>CHED</strong><span>Philippine accreditation</span></div>
          <div><strong>Global</strong><span>International alumni network</span></div>
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Ready to start?</p>
      <h2>Your future begins with a single step.</h2>
      <p className="cta-subtitle">Apply online, download the application form or talk to our admissions team.</p>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/contact">Talk to admissions</Link>
      </div>
    </section>
  </div>;
}
