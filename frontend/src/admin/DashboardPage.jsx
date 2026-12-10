import { Link } from "../services/router";

const cards = [
  ["slides", "Hero slides", "Manage the homepage image carousel."],
  ["staff", "Staff profiles", "Add and maintain leadership and staff details."],
  ["programs", "Academic programs", "Publish awards, duration and entry requirements."],
  ["documents", "Documents & downloads", "Upload fee structures, application forms and policies."],
  ["pages", "Website pages", "Edit the Director’s Message and other page content."],
  ["sections", "Page sections", "Manage cards, timelines, steps and CTAs on every page."],
  ["news", "News & announcements", "Keep the WCC community informed."],
  ["events", "Events", "Schedule campus activities and Google Calendar dates."],
  ["media", "Media library", "Organise website images and videos."],
  ["banners", "Banners & posters", "Promotional images for the homepage and site."],
  ["testimonials", "Testimonials", "Student and community quotes for the homepage."],
  ["applications", "Student applications", "Review online applications from prospective students."],
  ["inquiries", "Contact enquiries", "Read and respond to messages from the website."],
];

export default function DashboardPage() {
  return <div className="admin-page"><p className="eyebrow">Overview</p><h1>Good morning.</h1><p className="admin-intro">Everything you need to keep the WCC website current, clear and useful.</p><div className="admin-cards">{cards.map(([path, title, copy]) => <Link to={`/admin/${path}`} key={path}><span className="card-icon">{title.charAt(0)}</span><h2>{title}</h2><p>{copy}</p><strong>Manage →</strong></Link>)}</div><div className="workflow"><div><span>01</span><h3>Create</h3><p>Add accurate content and save it as a draft.</p></div><div><span>02</span><h3>Review</h3><p>Check names, dates, links and images.</p></div><div><span>03</span><h3>Publish</h3><p>Make approved content visible to everyone.</p></div></div></div>;
}
