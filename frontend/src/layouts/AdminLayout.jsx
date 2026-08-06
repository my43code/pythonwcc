import { getToken, setToken } from "../services/api";
import { NavLink, navigate, useNavigate } from "../services/router";

const items = [["", "Overview"], ["staff", "Staff"], ["programs", "Programs"], ["news", "News"], ["events", "Events"], ["media", "Media"]];

export default function AdminLayout({ children }) {
  const go = useNavigate();
  if (!getToken()) { navigate("/admin/login", true); return null; }
  return <div className="admin-shell">
    <aside>
      <div className="brand light"><span className="brand-mark">W</span><span>WCC Admin<small>Content workspace</small></span></div>
      <nav>{items.map(([path, label]) => <NavLink key={label} end={!path} to={`/admin/${path}`}>{label}</NavLink>)}</nav>
      <button className="text-button" onClick={() => { setToken(null); go("/admin/login"); }}>Sign out</button>
    </aside>
    <section className="admin-main"><header><div><span className="status-dot" /> Website workspace</div><a href="/" target="_blank">View website ↗</a></header>{children}</section>
  </div>;
}
