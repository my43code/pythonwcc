import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState(null);
  const revealRef = useScrollReveal({ contentKey: `${filter}-${items.length}` });
  const [imageCount, imageCountRef] = useCountUp(items.filter(i => i.media_type === "image").length, 1200);
  const [videoCount, videoCountRef] = useCountUp(items.filter(i => i.media_type === "video").length, 1200);

  useEffect(() => {
    api("/media")
      .then(data => setItems([...data].sort((a, b) => a.display_order - b.display_order)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const close = e => { if (e.key === "Escape") setLightbox(null); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [lightbox]);

  const visible = filter === "all" ? items : items.filter(item => item.media_type === filter.slice(0, -1));

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">Images & Videos</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Experience life around the WCC campus.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Classrooms, student activities, institutional milestones and community events captured by the WCC team. Browse our collection or filter by type.
      </p>
    </section>

    {/* ── Stats ── */}
    {items.length > 0 && <section className="stats-row" aria-label="Gallery stats" style={{ paddingBlock: 40 }}>
      <div className="stat-item reveal" ref={imageCountRef}><span className="stat-number">{imageCount}</span><span className="stat-label">Photos</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.15s" }} ref={videoCountRef}><span className="stat-number">{videoCount}</span><span className="stat-label">Videos</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}><span className="stat-number">{items.length}</span><span className="stat-label">Total media</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.45s" }}><span className="stat-number">WCC</span><span className="stat-label">Campus life</span></div>
    </section>}

    <section className="section" style={{ paddingTop: 20 }}>
      <div className="gallery-filters reveal">
        {["all", "images", "videos"].map(value => <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value === "all" ? `All (${items.length})` : value === "images" ? `Photos (${items.filter(i => i.media_type === "image").length})` : `Videos (${items.filter(i => i.media_type === "video").length})`}</button>)}
      </div>

      {visible.length ? <div className="media-grid">
        {visible.map((item, index) => <article key={item.id} className="reveal-scale img-zoom card-lift card-shine" style={{ transitionDelay: `${index * 0.08}s` }}>
          {item.media_type === "image"
            ? <img src={item.url} alt={item.alt_text || item.title} loading="lazy" onClick={() => setLightbox(item)} style={{ cursor: "pointer" }} />
            : <a className="video-card" href={item.url} target="_blank" rel="noreferrer">{item.thumbnail_url ? <img src={item.thumbnail_url} alt={item.alt_text || item.title} /> : <span>{"▶"}</span>}</a>
          }
          <h2>{item.title}</h2>
        </article>)}
      </div> : <div className="public-empty"><h2>No published media yet.</h2><p>Images and videos added in the admin dashboard will appear here.</p></div>}
    </section>

    {/* ── Lightbox ── */}
    {lightbox && <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label="Image preview">
      <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
        <img src={lightbox.url} alt={lightbox.alt_text || lightbox.title} />
        <div className="lightbox-caption">
          <h3>{lightbox.title}</h3>
          {lightbox.alt_text && <p>{lightbox.alt_text}</p>}
        </div>
        <button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">{"×"}</button>
      </div>
    </div>}

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Want to be part of this?</p>
      <h2>Join the WCC community and create memories that last.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/contact">Visit campus</Link>
      </div>
    </section>
  </div>;
}
