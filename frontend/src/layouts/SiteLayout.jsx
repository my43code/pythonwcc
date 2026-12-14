import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../services/api";
import { Link, NavLink, usePath } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const menus = [
  { label: "About Us", path: "/about", items: [["Overview", "/about"], ["Vision & Mission", "/vision-mission"], ["History", "/history"], ["Director's Message", "/director"], ["Leadership Team", "/leadership"], ["Images & Videos", "/gallery"]] },
  { label: "Academics", path: "/programs", items: [["Programs", "/programs"], ["Fee Structure", "/fees"], ["Admissions", "/admissions"], ["Apply Online", "/apply"], ["E-Learning", "/e-learning"]] },
  { label: "Campus Life", path: "/facilities", items: [["Facilities", "/facilities"], ["News & Events", "/news"], ["Alumni", "/alumni"]] },
];

const searchablePages = [
  ["Home", "/", "WCC tertiary education applications 2026"], ["Overview", "/about", "About Waigani Christian College"],
  ["Vision & Mission", "/vision-mission", "Christian values purpose mission"], ["History", "/history", "WCC story and beginnings"],
  ["Director's Message", "/director", "Message from the director"], ["Leadership Team", "/leadership", "College leaders and staff"],
  ["Images & Videos", "/gallery", "Campus media gallery"], ["Programs", "/programs", "Diploma bachelor degrees courses"],
  ["Fee Structure", "/fees", "Tuition program costs fee schedule download"],
  ["Admissions", "/admissions", "Apply eligibility requirements 2026"], ["Apply Online", "/apply", "Application form submit enrol"],
  ["E-Learning", "/e-learning", "Online learning student portal"],
  ["Facilities", "/facilities", "Campus classrooms conference room"], ["News & Events", "/news", "Announcements college events"],
  ["Alumni", "/alumni", "Graduates and alumni community"], ["Contact Us", "/contact", "Phone email location Port Moresby"],
];

function SocialIcon({ name }) {
  const paths = {
    facebook: "M14 22v-8h2.8l.4-3H14V9.1c0-.9.3-1.5 1.6-1.5h1.8V5c-.3 0-1.4-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.8v3h2.8v8H14Z",
    youtube: "M22.5 7.2a2.8 2.8 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 4.8 2.8 2.8 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-4.8ZM9.8 15.2V8.8L15.5 12l-5.7 3.2Z",
    linkedin: "M6.4 8.1H2.8V21h3.6V8.1ZM4.6 2A2.1 2.1 0 1 0 4.6 6.2 2.1 2.1 0 0 0 4.6 2ZM21.2 13.6c0-3.9-2.1-5.8-4.9-5.8a4.3 4.3 0 0 0-3.9 2.1V8.1H8.8V21h3.6v-6.4c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.6l.7-7.4Z",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function ContactIcon({ name }) {
  const paths = {
    location: "M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Zm0-8.5A2.5 2.5 0 1 1 12 7a2.5 2.5 0 0 1 0 5.5Z",
    phone: "M7.1 3H4.3C3.6 3 3 3.6 3 4.3 3 13.5 10.5 21 19.7 21c.7 0 1.3-.6 1.3-1.3v-2.8c0-.6-.4-1.1-1-1.3l-3-.8c-.5-.1-1 0-1.3.4l-.7.9a14.7 14.7 0 0 1-7.1-7.1l.9-.7c.4-.3.5-.8.4-1.3l-.8-3c-.2-.6-.7-1-1.3-1Z",
    email: "M3 5h18v14H3V5Zm2 2v.7l7 4.8 7-4.8V7H5Zm14 10V10l-7 4.7L5 10v7h14Z",
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function NewsTicker() {
  const [headlines, setHeadlines] = useState([]);
  useEffect(() => {
    api("/news").then(items => {
      if (items.length) setHeadlines(items.slice(0, 5));
    }).catch(() => {});
  }, []);
  if (!headlines.length) return null;
  const doubled = [...headlines, ...headlines];
  return <div className="news-ticker" aria-label="Latest news updates">
    <span className="ticker-label">Latest Updates</span>
    <div className="ticker-track">
      <div className="ticker-content">
        {doubled.map((item, index) => <Link key={`${item.id}-${index}`} to="/news" className="ticker-item">
          <span className="ticker-dot" />
          {item.title}
        </Link>)}
      </div>
    </div>
  </div>;
}

export default function SiteLayout({ children }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const searchInput = useRef(null);
  const path = usePath();
  const footerRef = useScrollReveal();
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return searchablePages.slice(0, 6);
    return searchablePages.filter(([title, , keywords]) => `${title} ${keywords}`.toLowerCase().includes(term));
  }, [query]);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
    const closeOnEscape = event => { if (event.key === "Escape") { setSearchOpen(false); setOpenMenu(null); setMobileOpen(false); } };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [searchOpen]);

  useEffect(() => {
    let raf;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 60);
        setShowBackToTop(window.scrollY > 500);
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docH > 0 ? (window.scrollY / docH) * 100 : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeNavigation = () => { setOpenMenu(null); setMobileOpen(false); };

  return <div className="site-shell">
    <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {mobileOpen && <div className="nav-backdrop visible" onClick={closeNavigation} aria-hidden="true" />}
    <div className="header-wrap">
      <div className="utility-bar"><span>Matthew 6:33 · Seek first the kingdom of God</span><div><a href="tel:+6753424899">+675 342 4899</a><Link to="/admissions">Admissions</Link><Link to="/admin/login">Staff login</Link></div></div>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <Link className="brand" to="/"><img className="brand-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" /><span>Waigani Christian College<small>Tertiary Education</small><em className="brand-verse"><b>Matthew 6:33 —</b> {"“"}But seek ye first the kingdom of God, and His righteousness; and all these things shall be added unto you{"”"}</em></span></Link>
        <nav className={mobileOpen ? "open" : ""} aria-label="Main navigation" onClickCapture={event => { if (event.target.closest("a")) closeNavigation(); }}>
          <NavLink to="/" end>Home</NavLink>
          {menus.map(menu => <div className={`nav-group ${openMenu === menu.label ? "open" : ""}`} key={menu.label} onMouseEnter={() => setOpenMenu(menu.label)} onMouseLeave={() => setOpenMenu(null)}>
            <button type="button" aria-expanded={openMenu === menu.label} onClick={() => setOpenMenu(current => current === menu.label ? null : menu.label)}>{menu.label}<span aria-hidden="true">{"⌄"}</span></button>
            <div className="dropdown-menu"><div><p>{menu.label}</p><Link className="dropdown-feature" to={menu.path}>Explore {menu.label}<span>{"→"}</span></Link></div><div>{menu.items.map(([label, path]) => <NavLink key={path} to={path}>{label}<span>{"→"}</span></NavLink>)}</div></div>
          </div>)}
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>
        <div className="header-actions"><button className="search-button" type="button" aria-label="Search WCC website" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg><span>Search</span></button><Link className="button small" to="/apply">Apply Now</Link></div>
        <button className={`mobile-menu-button${mobileOpen ? " active" : ""}`} type="button" aria-label="Toggle navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(value => !value)}><span /><span /><span /></button>
      </header>
    </div>
    {searchOpen && <section className="site-search" role="search"><div className="search-inner"><div className="search-title"><p className="eyebrow">Search WCC</p><h2>What can we help you find?</h2></div><label><span className="sr-only">Search pages</span><input ref={searchInput} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search programs, admissions, facilities and more" /></label><button className="search-close" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>{"×"}</button><div className="search-results">{results.length ? results.map(([title, path]) => <Link key={path} to={path} onClick={() => setSearchOpen(false)}>{title}<span>{"→"}</span></Link>) : <p>No matching pages. Try "programs" or "admissions".</p>}</div></div></section>}
    <NewsTicker />
    <main id="main-content" key={path} className="page-transition">{children}</main>
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-grid"><Link to="/sitemap">Site map</Link></div>
      <div className="footer-grid">
        <div className="footer-about footer-reveal"><div className="brand light"><img className="brand-logo footer-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" /><span>Waigani Christian College<small>Tertiary Education</small></span></div><blockquote>"But seek ye first the kingdom of God, and His righteousness; and all these things shall be added unto you." <cite>Matthew 6:33</cite></blockquote><p>Christ-centred tertiary education that equips students to learn, lead and serve Papua New Guinea.</p><div className="social-links"><a href="https://www.facebook.com/profile.php?id=61584011243467" target="_blank" rel="noreferrer" aria-label="WCC on Facebook"><SocialIcon name="facebook" /></a><a href="https://www.youtube.com/channel/UCST6gzxMCCitWLwJFh7Znrg" target="_blank" rel="noreferrer" aria-label="WCC on YouTube"><SocialIcon name="youtube" /></a><a href="https://www.linkedin.com/company/waigani-christian-college/posts/?feedView=all&viewAsMember=true" target="_blank" rel="noreferrer" aria-label="WCC on LinkedIn"><SocialIcon name="linkedin" /></a></div></div>
        <div className="footer-links footer-reveal" style={{ transitionDelay: "0.1s" }}><strong>Explore WCC</strong><Link className="anim-underline" to="/about">About Us</Link><Link className="anim-underline" to="/programs">Programs</Link><Link className="anim-underline" to="/admissions">Admissions</Link><Link className="anim-underline" to="/news">News & Events</Link><Link className="anim-underline" to="/contact">Contact Us</Link></div>
        <div className="footer-links footer-reveal" style={{ transitionDelay: "0.2s" }}><strong>Student Links</strong><a className="anim-underline" href="https://myportal.pcu.edu.ph" target="_blank" rel="noreferrer">PCU MyPortal {"↗"}</a><a className="anim-underline" href="https://bluebook.pcu.edu.ph" target="_blank" rel="noreferrer">PCU Learning System {"↗"}</a><a className="anim-underline" href="https://apply.dherst.gov.pg" target="_blank" rel="noreferrer">DHERST NOAS {"↗"}</a><Link className="anim-underline" to="/e-learning">E-Learning</Link><Link className="anim-underline" to="/admin/login">Staff Login</Link></div>
        <div className="footer-contact footer-reveal" style={{ transitionDelay: "0.3s" }}><strong>Contact Us</strong><p><ContactIcon name="location" /><span>Waigani Christian College<br />Port Moresby, Papua New Guinea</span></p><p><ContactIcon name="phone" /><a href="tel:+6753424899">+675 342 4899 / 342 4905</a></p><p><ContactIcon name="email" /><a href="mailto:info@wcc.ac.pg">info@wcc.ac.pg</a></p></div>
      </div>
      <div className="footer-bottom">
        <span>{"©"} 2026 Waigani Christian College {"—"} Tertiary Education. All rights reserved.</span>
        <div>
          <Link to="/vision-mission">Vision & Mission</Link>
          <Link to="/contact">Contact & Directions</Link>
          <Link to="/admin/login" className="admin-login-link">{"🔒"} Admin</Link>
        </div>
      </div>
      <div className="footer-dev">Developed by Manu Maso</div>
    </footer>
    <button className={`back-to-top${showBackToTop ? " visible" : ""}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{"↑"}</button>
  </div>;
}
