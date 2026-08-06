import { Link, NavLink } from "../services/router";

export default function SiteLayout({ children }) {
  return <div className="site-shell">
    <header className="site-header">
      <Link className="brand" to="/"><img className="brand-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" /><span>Waigani Christian College<small>Tertiary Education</small></span></Link>
      <nav>
        <NavLink to="/">Home</NavLink><NavLink to="/about">About</NavLink>
        <NavLink to="/programs">Programs</NavLink><NavLink to="/news">News & events</NavLink><NavLink to="/contact">Contact</NavLink>
      </nav>
      <Link className="button small" to="/contact">Apply for 2026</Link>
    </header>
    <main>{children}</main>
    <footer>
      <div><div className="brand light"><img className="brand-logo footer-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" /><span>Waigani Christian College<small>Matthew 6:33</small></span></div><p>Christ-centred tertiary education for Papua New Guinea.</p></div>
      <div><strong>Visit</strong><p>Port Moresby<br />Papua New Guinea</p></div>
      <div><strong>Contact</strong><p>info@wcc.ac.pg<br />+675 342 4899</p></div>
    </footer>
  </div>;
}
