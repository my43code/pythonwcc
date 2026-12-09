import { Link } from "../services/router";
import { siteGroups } from "../services/siteMap";
import useScrollReveal from "../hooks/useScrollReveal";

export default function SiteMapPage() {
  const revealRef = useScrollReveal();
  return <div className="page" ref={revealRef}>
    <div className="section-line reveal" />
    <p className="eyebrow reveal-left">Explore WCC</p>
    <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Site map</h1>
    <p className="lead reveal-left" style={{ transitionDelay: "0.2s" }}>Find admissions information, academic programs, and college resources.</p>
    <nav className="catalog" aria-label="Site map">
      {Object.entries(siteGroups).map(([title, links], index) => <article key={title} className="reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
        <h2>{title}</h2>
        <ul>{links.map(([label, path]) => <li key={path}><Link className="anim-underline" to={path}>{label}</Link></li>)}</ul>
      </article>)}
    </nav>
  </div>;
}
