import { Link } from "../services/router";
import { siteGroups } from "../services/siteMap";
import useScrollReveal from "../hooks/useScrollReveal";

export default function SiteMapPage() {
  const revealRef = useScrollReveal();
  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Explore WCC</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Site map</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>Find admissions information, academic programs, campus resources and everything else on the WCC website — all in one place.</p>
    </section>

    <section className="section">
      <nav className="sitemap-grid" aria-label="Site map">
        {Object.entries(siteGroups).map(([title, links], index) => <article key={title} className="sitemap-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <h2>{title}</h2>
          <ul>{links.map(([label, path]) => <li key={path}><Link className="anim-underline" to={path}>{label}</Link></li>)}</ul>
        </article>)}
      </nav>
    </section>

    <section className="section" style={{ paddingTop: 0 }}>
      <div className="info-grid reveal">
        <article className="card-lift"><span>Need help?</span><p><Link className="anim-underline" to="/contact" style={{ color: "var(--red)", fontWeight: 700 }}>Contact us</Link> and the WCC team will point you in the right direction.</p></article>
        <article className="card-lift"><span>Ready to apply?</span><p><Link className="anim-underline" to="/apply" style={{ color: "var(--red)", fontWeight: 700 }}>Start your application</Link> online or download the paper form.</p></article>
        <article className="card-lift"><span>Browse programs</span><p><Link className="anim-underline" to="/programs" style={{ color: "var(--red)", fontWeight: 700 }}>View all programs</Link> and find the right pathway for your career goals.</p></article>
      </div>
    </section>
  </div>;
}
