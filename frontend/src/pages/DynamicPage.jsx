import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

export default function DynamicPage({ slug, fallback }) {
  const [page, setPage] = useState(fallback);
  const [sections, setSections] = useState([]);
  const [staff, setStaff] = useState([]);
  const [media, setMedia] = useState([]);
  const revealRef = useScrollReveal({ contentKey: `${slug}-${sections.length}` });

  useEffect(() => {
    Promise.allSettled([
      api("/pages"),
      api(`/page-sections?page_slug=${slug}`),
      api("/staff"),
      api("/media"),
    ]).then(([pagesResult, sectionsResult, staffResult, mediaResult]) => {
      if (pagesResult.status === "fulfilled") {
        const match = pagesResult.value.find(item => item.slug === slug);
        if (match) setPage(match);
      }
      if (sectionsResult.status === "fulfilled") setSections(sectionsResult.value);
      if (staffResult.status === "fulfilled") setStaff(staffResult.value.slice(0, 4));
      if (mediaResult.status === "fulfilled") setMedia(mediaResult.value.filter(m => m.media_type === "image").slice(0, 6));
    });
  }, [slug]);

  const paragraphs = (page.body || page.description || "").split(/\n+/).filter(Boolean);

  const cards = sections.filter(s => s.section_type === "card");
  const timeline = sections.filter(s => s.section_type === "timeline");
  const steps = sections.filter(s => s.section_type === "step");
  const requirements = sections.filter(s => s.section_type === "requirement");
  const dates = sections.filter(s => s.section_type === "date");
  const goals = sections.filter(s => s.section_type === "goal");
  const features = sections.filter(s => s.section_type === "feature");
  const facilities = sections.filter(s => s.section_type === "facility");
  const cta = sections.find(s => s.section_type === "cta");

  return <div className="informational-page" ref={revealRef}>
    {/* ── Hero ── */}
    <section className="info-hero">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">{page.eyebrow}</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>{page.summary || page.title}</h1>
      {paragraphs.slice(0, 2).map((paragraph, index) => <p className="lead narrow reveal-left" key={index} style={{ transitionDelay: `${(index + 2) * 0.1}s` }}>{paragraph}</p>)}
    </section>

    {/* ── Body content with image ── */}
    {(paragraphs.length > 2 || page.image_url) && <section className="section">
      <div className="dynamic-page">
        <div className="dynamic-page-copy">
          {paragraphs.slice(2).map((paragraph, index) => <p className="lead narrow reveal-left" key={index} style={{ transitionDelay: `${index * 0.1}s` }}>{paragraph}</p>)}
        </div>
        {page.image_url && <img className="dynamic-page-image img-clip-reveal" src={page.image_url} alt={page.title} />}
      </div>
    </section>}

    {/* ── Cards grid (overview values, vision/mission pillars) ── */}
    {cards.length > 0 && <section className="section">
      <div className="why-grid">
        {cards.map((card, index) => <article key={card.id} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
          {card.icon && <span className="why-icon">{card.icon}</span>}
          {card.image_url && <div className="why-card-image img-zoom"><img src={card.image_url} alt={card.title} /></div>}
          <h3>{card.title}</h3>
          <p>{card.content}</p>
          {card.link_url && <a className="anim-underline" href={card.link_url} target={card.link_url.startsWith("http") ? "_blank" : undefined} rel={card.link_url.startsWith("http") ? "noreferrer" : undefined} style={{ marginTop: 10, display: "inline-block", color: "var(--red)", fontWeight: 700, fontSize: 13 }}>{card.link_label || "Learn more"} {"→"}</a>}
        </article>)}
      </div>
    </section>}

    {/* ── Strategic goals ── */}
    {goals.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Strategic Goals</p><h2>What we are working toward</h2></div>
      <div className="goals-grid">
        {goals.map((goal, index) => <div key={goal.id} className="goal-item reveal" style={{ transitionDelay: `${index * 0.08}s` }}>
          <span className="goal-num">0{index + 1}</span>
          <p>{goal.content}</p>
        </div>)}
      </div>
    </section>}

    {/* ── Timeline (history page) ── */}
    {timeline.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 40 }}><div className="section-line" /><p className="eyebrow">Our Journey</p><h2>Milestones in the WCC story</h2></div>
      <div className="timeline">
        {timeline.map((item, index) => <div key={item.id} className={`timeline-item reveal${index % 2 === 0 ? "-left" : "-right"}`} style={{ transitionDelay: `${index * 0.1}s` }}>
          <div className="timeline-marker"><span>{item.subtitle}</span></div>
          <div className="timeline-content card-lift">
            {item.image_url && <div className="timeline-image img-zoom"><img src={item.image_url} alt={item.title} /></div>}
            <h3>{item.title}</h3>
            <p>{item.content}</p>
          </div>
        </div>)}
      </div>
    </section>}

    {/* ── Admissions steps ── */}
    {steps.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">How to Apply</p><h2>Your admissions journey</h2></div>
      <div className="steps-grid">
        {steps.map((step, index) => <article key={step.id} className="step-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="step-num">{step.icon || `0${index + 1}`}</span>
          <h3>{step.title}</h3>
          <p>{step.content}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Requirements list ── */}
    {requirements.length > 0 && <section className="section">
      <div className="split">
        <div className="reveal-left"><div className="section-line" /><p className="eyebrow">What You Need</p><h2>Application requirements</h2></div>
        <div className="reveal-right">
          <ul className="check-list">
            {requirements.map(req => <li key={req.id}>{req.title}</li>)}
          </ul>
        </div>
      </div>
    </section>}

    {/* ── Key dates ── */}
    {dates.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Key Dates</p><h2>Admissions calendar</h2></div>
      <div className="dates-grid">
        {dates.map((item, index) => <div key={item.id} className="date-item reveal card-lift" style={{ transitionDelay: `${index * 0.08}s` }}>
          <strong>{item.content}</strong><span>{item.title}</span>
        </div>)}
      </div>
    </section>}

    {/* ── Features (e-learning) ── */}
    {features.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Digital Learning</p><h2>Your online learning tools</h2></div>
      <div className="why-grid">
        {features.map((f, index) => <article key={f.id} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
          {f.icon && <span className="why-icon">{f.icon}</span>}
          {f.image_url && <div className="why-card-image img-zoom"><img src={f.image_url} alt={f.title} /></div>}
          <h3>{f.title}</h3>
          <p>{f.content}</p>
          {f.link_url && <a className="anim-underline" href={f.link_url} target="_blank" rel="noreferrer" style={{ marginTop: 10, display: "inline-block", color: "var(--red)", fontWeight: 700, fontSize: 13 }}>{f.link_label || "Access portal"} {"↗"}</a>}
        </article>)}
      </div>
    </section>}

    {/* ── Facilities grid ── */}
    {facilities.length > 0 && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Our Campus</p><h2>Spaces designed for learning</h2></div>
      <div className="why-grid">
        {facilities.map((f, index) => <article key={f.id} className="why-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          {f.icon && <span className="why-icon">{f.icon}</span>}
          {f.image_url && <div className="why-card-image img-zoom"><img src={f.image_url} alt={f.title} /></div>}
          <h3>{f.title}</h3>
          <p>{f.content}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Media gallery preview ── */}
    {media.length > 0 && (slug === "overview" || slug === "facilities" || slug === "alumni") && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Campus Gallery</p><h2>See our campus in pictures</h2></div>
      <div className="media-grid">
        {media.map((item, index) => <article key={item.id} className="reveal card-lift img-zoom" style={{ transitionDelay: `${index * 0.1}s` }}>
          <img src={item.url} alt={item.alt_text || item.title} />
          <h2>{item.title}</h2>
        </article>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost" to="/gallery">View full gallery {"→"}</Link></div>
    </section>}

    {/* ── Staff preview ── */}
    {staff.length > 0 && (slug === "overview" || slug === "alumni" || slug === "director-message") && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Our People</p><h2>Meet the team</h2></div>
      <div className="staff-preview-grid">
        {staff.map((person, index) => <article key={person.id} className="staff-preview-card reveal card-lift" style={{ transitionDelay: `${index * 0.12}s` }}>
          <div className="staff-preview-photo img-zoom">
            {person.photo_url ? <img src={person.photo_url} alt={person.name} /> : <span>{person.name.split(" ").map(p => p[0]).slice(0, 2).join("")}</span>}
          </div>
          <div className="staff-preview-info">
            <strong>{person.name}</strong>
            <span>{person.title}</span>
          </div>
        </article>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost" to="/leadership">View full leadership team {"→"}</Link></div>
    </section>}

    {/* ── CTA ── */}
    {cta ? <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">{cta.subtitle}</p>
      <h2>{cta.title}</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to={cta.link_url}>{cta.link_label}</Link>
        {cta.content && cta.icon && <Link className="button outline-light" to={cta.icon}>{cta.content}</Link>}
      </div>
    </section> : <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <p className="eyebrow">Learn more</p>
      <h2>Explore what WCC has to offer.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/programs">View programs</Link>
        <Link className="button outline-light" to="/contact">Get in touch</Link>
      </div>
    </section>}
  </div>;
}
