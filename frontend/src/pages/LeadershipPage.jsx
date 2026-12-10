import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.4 8.1H2.8V21h3.6V8.1ZM4.6 2A2.1 2.1 0 1 0 4.6 6.2 2.1 2.1 0 0 0 4.6 2ZM21.2 13.6c0-3.9-2.1-5.8-4.9-5.8a4.3 4.3 0 0 0-3.9 2.1V8.1H8.8V21h3.6v-6.4c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.6l.7-7.4Z" /></svg>;
}

export default function LeadershipPage() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const revealRef = useScrollReveal({ contentKey: `${staff.length}` });
  const [staffCount, staffCountRef] = useCountUp(staff.length, 1400);

  useEffect(() => {
    api("/staff")
      .then(items => setStaff([...items].sort((a, b) => a.display_order - b.display_order)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const positions = [...new Set(staff.map(s => s.position).filter(Boolean))];

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line-gradient reveal" />
      <p className="eyebrow reveal-left">Leadership Team</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>People who lead with courage, compassion and accountability.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Meet the academic and administrative leaders responsible for guiding the WCC learning community. Our team brings together experienced educators, church leaders and professionals committed to developing the next generation.
      </p>
    </section>

    {/* ── Stats ── */}
    {staff.length > 0 && <section className="stats-row watermark" data-watermark="Team" aria-label="Team stats" style={{ paddingBlock: 40 }}>
      <div className="stat-item reveal" ref={staffCountRef}><span className="stat-number">{staffCount}</span><span className="stat-label">Team members</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.15s" }}><span className="stat-number">{positions.length || "—"}</span><span className="stat-label">Departments</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}><span className="stat-number">PCU</span><span className="stat-label">International faculty</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.45s" }}><span className="stat-number">100%</span><span className="stat-label">Committed to students</span></div>
    </section>}

    <section className="section" style={{ paddingTop: 20 }}>
      {loading ? <div className="content-loading">Loading leadership profiles…</div> : staff.length ? (
        <div className="leadership-grid">
          {staff.map((person, index) => <article key={person.id} className={`${index % 2 === 0 ? "reveal-left" : "reveal-right"} card-lift`} style={{ transitionDelay: `${index * 0.1}s` }}>
            <div className="profile-photo img-zoom">
              {person.photo_url ? <img src={person.photo_url} alt={person.name} /> : <span>{person.name.split(" ").map(part => part[0]).slice(0, 2).join("")}</span>}
            </div>
            <div>
              <p>{person.title}</p>
              {person.position && <p className="staff-position">{person.position}</p>}
              <h2>{person.name}</h2>
              <div className="profile-bio">{person.bio}</div>
              <div className="staff-contact-links">
                {person.email && <a href={`mailto:${person.email}`} className="staff-link"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M3 5h18v14H3V5Zm2 2v.7l7 4.8 7-4.8V7H5Zm14 10V10l-7 4.7L5 10v7h14Z" /></svg>{person.email}</a>}
                {person.phone && <a href={`tel:${person.phone}`} className="staff-link"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M7.1 3H4.3C3.6 3 3 3.6 3 4.3 3 13.5 10.5 21 19.7 21c.7 0 1.3-.6 1.3-1.3v-2.8c0-.6-.4-1.1-1-1.3l-3-.8c-.5-.1-1 0-1.3.4l-.7.9a14.7 14.7 0 0 1-7.1-7.1l.9-.7c.4-.3.5-.8.4-1.3l-.8-3c-.2-.6-.7-1-1.3-1Z" /></svg>{person.phone}</a>}
                {person.linkedin_url && <a href={person.linkedin_url} target="_blank" rel="noreferrer" className="staff-link staff-linkedin"><LinkedInIcon /> LinkedIn</a>}
              </div>
            </div>
          </article>)}
        </div>
      ) : (
        <div className="public-empty">
          <h2>Leadership profiles are being prepared.</h2>
          <p>Profiles published from the WCC admin dashboard will appear here.</p>
        </div>
      )}
    </section>

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Join the team</p>
      <h2>Interested in teaching or serving at WCC?</h2>
      <p className="cta-subtitle">We're always looking for qualified, passionate people to join our community.</p>
      <div className="actions">
        <Link className="button cream" to="/contact">Get in touch</Link>
        <Link className="button outline-light" to="/about">About WCC</Link>
      </div>
    </section>
  </div>;
}
