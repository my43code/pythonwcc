import { useEffect, useState } from "react";
import { api } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const revealRef = useScrollReveal();

  useEffect(() => {
    api("/media")
      .then(data => setItems([...data].sort((a, b) => a.display_order - b.display_order)))
      .catch(() => {});
  }, []);

  const visible = filter === "all" ? items : items.filter(item => item.media_type === filter.slice(0, -1));

  return <div className="page gallery-page" ref={revealRef}>
    <div className="section-line reveal" />
    <p className="eyebrow reveal-left">Images & Videos</p>
    <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Experience life around the WCC campus.</h1>
    <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>Classrooms, student activities, institutional milestones and community events published by the WCC team.</p>
    <div className="gallery-filters reveal" style={{ transitionDelay: "0.3s" }}>
      {["all", "images", "videos"].map(value => <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value}</button>)}
    </div>
    {visible.length ? <div className="media-grid">
      {visible.map((item, index) => <article key={item.id} className="reveal-scale img-zoom card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
        {item.media_type === "image" ? <img src={item.url} alt={item.alt_text || item.title} loading="lazy" /> : <a className="video-card" href={item.url} target="_blank" rel="noreferrer">{item.thumbnail_url ? <img src={item.thumbnail_url} alt={item.alt_text || item.title} /> : <span>{"▶"}</span>}</a>}
        <h2>{item.title}</h2>
      </article>)}
    </div> : <div className="public-empty"><h2>No published media yet.</h2><p>Images and videos added in the admin dashboard will appear here.</p></div>}
  </div>;
}
