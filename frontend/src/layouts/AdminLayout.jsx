import { getToken, setToken } from "../services/api";
import { NavLink, navigate, useNavigate } from "../services/router";

const items = [["", "Overview"], ["staff", "Staff"], ["programs", "Programs"], ["pages", "Website Pages"], ["news", "News"], ["events", "Events"], ["media", "Media"], ["inquiries", "Enquiries"]];

export default function AdminLayout({ children }) {
  const go = useNavigate();
  if (!getToken()) { navigate("/admin/login", true); return null; }
  return <div className="admin-shell">
    <aside>
      <div className="brand light"><img className="brand-logo admin-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" /><span>WCC Admin<small>Content workspace</small></span></div>
      <nav>{items.map(([path, label]) => <NavLink key={label} end={!path} to={`/admin/${path}`}>{label}</NavLink>)}</nav>
      <button className="text-button" onClick={() => { setToken(null); go("/admin/login"); }}>Sign out</button>
    </aside>
    <section className="admin-main"><header><div><span className="status-dot" /> Website workspace</div><a href="/" target="_blank">View website ↗</a></header>{children}</section>
  </div>;
}
