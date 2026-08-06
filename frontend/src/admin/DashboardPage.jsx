import { Link } from "../services/router";

const cards = [["staff", "Staff profiles", "Add and maintain leadership and staff details."], ["programs", "Academic programs", "Publish awards, duration and entry requirements."], ["news", "News & announcements", "Keep the WCC community informed."], ["events", "Events", "Schedule campus activities and important dates."], ["media", "Media library", "Organise website images and videos."]];

export default function DashboardPage() {
  return <div className="admin-page"><p className="eyebrow">Overview</p><h1>Good morning.</h1><p className="admin-intro">Everything you need to keep the WCC website current, clear and useful.</p><div className="admin-cards">{cards.map(([path, title, copy]) => <Link to={`/admin/${path}`} key={path}><span className="card-icon">{title.charAt(0)}</span><h2>{title}</h2><p>{copy}</p><strong>Manage →</strong></Link>)}</div><div className="workflow"><div><span>01</span><h3>Create</h3><p>Add accurate content and save it as a draft.</p></div><div><span>02</span><h3>Review</h3><p>Check names, dates, links and images.</p></div><div><span>03</span><h3>Publish</h3><p>Make approved content visible to everyone.</p></div></div></div>;
}
