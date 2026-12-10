import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const fallbackNews = [{ id: "welcome", title: "WCC and Philippine Christian University open new tertiary pathways", excerpt: "Students can access internationally aligned degree programs while studying in Port Moresby.", category: "Announcement", author_name: "WCC Admin", published_at: "2026-01-01T00:00:00Z" }];

function googleDate(value) { return value ? new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "") : ""; }

function embedUrl(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  if (url.includes("facebook.com")) return url;
  return url;
}

function VideoEmbed({ url }) {
  const src = embedUrl(url);
  if (!src) return null;
  return <div className="news-video-embed reveal">
    <iframe src={src} title="Video" allowFullScreen loading="lazy" />
  </div>;
}

export default function NewsPage() {
  const [news, setNews] = useState(fallbackNews);
  const [events, setEvents] = useState([]);
  const [calendarId, setCalendarId] = useState(import.meta.env.VITE_GOOGLE_CALENDAR_ID || "info@wcc.ac.pg");
  const revealRef = useScrollReveal({ contentKey: `${news.length}-${events.length}` });

  useEffect(() => {
    Promise.allSettled([api("/news"), api("/events"), api("/settings")]).then(([newsResult, eventResult, settingsResult]) => {
      if (newsResult.status === "fulfilled" && newsResult.value.length) setNews(newsResult.value);
      if (eventResult.status === "fulfilled") setEvents(eventResult.value);
      if (settingsResult.status === "fulfilled" && settingsResult.value.integrations?.google_calendar_id) setCalendarId(settingsResult.value.integrations.google_calendar_id);
    });
  }, []);

  const calendarUrl = useMemo(() => `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&ctz=Pacific%2FPort_Moresby&mode=AGENDA`, [calendarId]);
  const featured = news[0];
  const remaining = news.slice(1);

  function addToCalendar(event) {
    const dates = `${googleDate(event.starts_at)}/${googleDate(event.ends_at || event.starts_at)}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${dates}&details=${encodeURIComponent(event.summary || "")}&location=${encodeURIComponent(event.venue || "Waigani Christian College")}`;
  }

  return <div className="informational-page" ref={revealRef}>
    <section className="info-hero">
      <div className="section-line-gradient reveal" />
      <p className="eyebrow reveal-left">News & Events</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>What's happening at WCC.</h1>
      <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>
        Announcements, institutional milestones, campus activities and important dates published by the WCC team. Stay informed about everything happening in our community.
      </p>
    </section>

    {/* ── Featured article ── */}
    {featured && <section className="section featured-article-section">
      <div className="featured-article reveal-scale card-lift">
        {featured.image_url && <div className="featured-article-image img-zoom"><img src={featured.image_url} alt="" /></div>}
        <div className="featured-article-body">
          <span className="home-news-tag">{featured.category || "Featured"}</span>
          <div className="news-meta">
            {featured.author_name && <span className="news-author">By {featured.author_name}</span>}
            <time>{featured.published_at ? new Date(featured.published_at).toLocaleDateString("en-PG", { day: "numeric", month: "long", year: "numeric" }) : ""}</time>
          </div>
          <h2>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          {featured.body && <div className="news-body">{featured.body.split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}</div>}
        </div>
      </div>
      {/* Featured article media row: second image + video */}
      {(featured.image2_url || featured.video_url) && <div className="featured-media-row reveal">
        {featured.image2_url && <div className="featured-media-img img-zoom card-lift"><img src={featured.image2_url} alt="" /></div>}
        {featured.video_url && <VideoEmbed url={featured.video_url} />}
      </div>}
    </section>}

    {/* ── News grid ── */}
    {remaining.length > 0 && <section className="section watermark parallax-bg" data-watermark="News">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line-gradient" /><p className="eyebrow">Latest News</p><h2>From the WCC community</h2></div>
      <div className="news-grid">
        {remaining.map((item, index) => <article key={item.id} className="news-card reveal card-lift tilt-hover" style={{ transitionDelay: `${index * 0.1}s` }}>
          {item.image_url && <div className="news-card-image img-zoom"><img src={item.image_url} alt="" /></div>}
          {item.video_url && !item.image_url && <VideoEmbed url={item.video_url} />}
          <div className="news-card-body">
            <span className="home-news-tag">{item.category || "News"}</span>
            <div className="news-meta">
              {item.author_name && <span className="news-author">By {item.author_name}</span>}
              <time>{item.published_at ? new Date(item.published_at).toLocaleDateString("en-PG", { day: "numeric", month: "long", year: "numeric" }) : "Draft date pending"}</time>
            </div>
            <h3>{item.title}</h3>
            <p>{item.excerpt}</p>
          </div>
          {/* Thumbnail row for second image */}
          {item.image2_url && <div className="news-card-extra"><img className="news-thumb" src={item.image2_url} alt="" /></div>}
        </article>)}
      </div>
    </section>}

    {/* ── Events + Calendar ── */}
    <div className="section-separator" aria-hidden="true" />
    <section className="events-calendar particles">
      <div className="events-column reveal-left">
        <div className="section-line-gradient" />
        <p className="eyebrow">Upcoming Events</p>
        <h2>Plan your next campus visit.</h2>
        <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>Mark your calendar for WCC events, orientation days, workshops and community gatherings.</p>
        {events.length ? <div className="event-list">
          {events.map((event, index) => <article key={event.id} className="reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
            <time><strong>{new Date(event.starts_at).toLocaleDateString("en-PG", { day: "2-digit" })}</strong><span>{new Date(event.starts_at).toLocaleDateString("en-PG", { month: "short" })}</span></time>
            <div>
              <h3>{event.title}</h3>
              <p>{event.venue || "Waigani Christian College"} · {new Date(event.starts_at).toLocaleTimeString("en-PG", { hour: "numeric", minute: "2-digit" })}</p>
              {event.summary && <p style={{ marginTop: 6 }}>{event.summary}</p>}
              <a className="anim-underline" href={addToCalendar(event)} target="_blank" rel="noreferrer">Add to Google Calendar {"↗"}</a>
            </div>
          </article>)}
        </div> : <div className="public-empty compact"><p>Events published from the admin dashboard will appear here.</p></div>}
      </div>
      <div className="calendar-embed reveal-right">
        <div><span>Google Calendar</span><a href={`https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(calendarId)}`} target="_blank" rel="noreferrer">Open calendar {"↗"}</a></div>
        <iframe title="WCC Google Calendar" src={calendarUrl} loading="lazy" />
      </div>
    </section>

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">Stay connected</p>
      <h2>Follow WCC for the latest updates.</h2>
      <div className="actions">
        <a className="button cream" href="https://www.facebook.com/profile.php?id=61584011243467" target="_blank" rel="noreferrer">Follow on Facebook</a>
        <Link className="button outline-light" to="/contact">Subscribe to updates</Link>
      </div>
    </section>
  </div>;
}
