import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function LeadershipPage() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api("/staff").then(items => setStaff([...items].sort((a, b) => a.display_order - b.display_order))).catch(() => {}).finally(() => setLoading(false)); }, []);
  return <div className="page leadership-page"><p className="eyebrow">Leadership Team</p><h1>People who lead with courage, compassion and accountability.</h1><p className="lead narrow">Meet the academic and administrative leaders responsible for guiding the WCC learning community.</p>{loading ? <div className="content-loading">Loading leadership profiles…</div> : staff.length ? <div className="leadership-grid">{staff.map(person => <article key={person.id}><div className="profile-photo">{person.photo_url ? <img src={person.photo_url} alt={person.name} /> : <span>{person.name.split(" ").map(part => part[0]).slice(0, 2).join("")}</span>}</div><div><p>{person.title}</p><h2>{person.name}</h2><div className="profile-bio">{person.bio}</div>{person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}</div></article>)}</div> : <div className="public-empty"><h2>Leadership profiles are being prepared.</h2><p>Profiles published from the WCC admin dashboard will appear here.</p></div>}</div>;
}
