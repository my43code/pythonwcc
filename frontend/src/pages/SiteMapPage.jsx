import { Link } from "../services/router";
import { siteGroups } from "../services/siteMap";

export default function SiteMapPage() {
  return <div className="page">
    <p className="eyebrow">Explore WCC</p>
    <h1>Site map</h1>
    <p className="lead">Find admissions information, academic programs, and college resources.</p>
    <nav className="catalog" aria-label="Site map">
      {Object.entries(siteGroups).map(([title, links]) => <article key={title}>
        <h2>{title}</h2>
        <ul>{links.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
      </article>)}
    </nav>
  </div>;
}
