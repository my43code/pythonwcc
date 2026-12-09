import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

const fallbackSlides = [
  { id: "f1", image_url: "/images/slides/pcu-delegates.jpg", eyebrow: "PCU–WCC partnership", heading: "Internationally aligned education, right here in Port Moresby.", description: "Applications are now open for the 2026 academic year.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f2", image_url: "/images/slides/leadership-team.jpg", eyebrow: "Christ-centred leadership", heading: "A college community committed to your future.", description: "Learn with people who believe in faith, excellence and service.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f3", image_url: "/images/slides/students-campus.jpg", eyebrow: "Life at WCC", heading: "Grow in knowledge. Lead with purpose.", description: "Build practical skills and the confidence to serve Papua New Guinea.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f4", image_url: "/images/slides/learning-environment.png", eyebrow: "Connected learning", heading: "Local study with international opportunity.", description: "Diploma and bachelor pathways designed for your next chapter.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
];

export default function HomePage() {
  const [slides, setSlides] = useState(fallbackSlides);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [programs, setPrograms] = useState([]);
  const [news, setNews] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [banners, setBanners] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const revealRef = useScrollReveal({ contentKey: `${programs.length}-${slides.length}-${testimonials.length}` });
  const [programCount, programCountRef] = useCountUp(programs.length || 8, 1800);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  useEffect(() => {
    api("/slides").then(data => { if (data.length) setSlides(data); }).catch(() => {});
    api("/programs?limit=6").then(setPrograms).catch(() => {});
    api("/news").then(items => { if (items.length) setNews(items.slice(0, 3)); }).catch(() => {});
    api("/testimonials").then(data => setTestimonials(data.slice(0, 4))).catch(() => {});
    api("/banners").then(data => setBanners(data.filter(b => b.placement === "homepage" || b.placement === "all"))).catch(() => {});
    api("/media?limit=6").then(data => setGallery(data.filter(m => m.media_type === "image").slice(0, 6))).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setHeroTextVisible(true), 300);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  const showSlide = index => { setHeroTextVisible(false); setTimeout(() => setActiveSlide((index + slides.length) % slides.length), 100); };

  return <div ref={revealRef}>
    {/* ── Hero carousel (from database) ── */}
    <section className="home-slider" aria-roledescription="carousel" aria-label="WCC campus highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, index) => <div className={`home-slide ${index === activeSlide ? "active" : ""}`} aria-hidden={index !== activeSlide} key={slide.id}>
        {slide.image_url && <img src={slide.image_url} alt={index === activeSlide ? slide.heading : ""} />}
        <div className="home-slide-overlay" />
        <div className={`home-slide-content ${index === activeSlide && heroTextVisible ? "text-animate-in" : "text-animate-out"}`}>
          <p className="eyebrow anim-fade-down">{slide.eyebrow}</p>
          <h1 className="anim-fade-up"><span className="shimmer-text">{slide.heading}</span></h1>
          <p className="anim-fade-up anim-delay-1">{slide.description}</p>
          <div className="actions anim-fade-up anim-delay-2">
            {slide.button_text && <Link className="button gold glow-pulse" to={slide.button_url || "/programs"}>{slide.button_text}</Link>}
            {slide.button2_text && <Link className="button outline-light" to={slide.button2_url || "/admissions"}>{slide.button2_text}</Link>}
          </div>
        </div>
      </div>)}
      <div className="deco-ring float-anim" style={{ width: 120, height: 120, top: "12%", right: "8%", borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-dot float-anim-slow" style={{ width: 10, height: 10, bottom: "25%", right: "15%", background: "var(--yellow)", opacity: 0.25 }} aria-hidden="true" />
      <button className="slider-arrow previous" type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>{"‹"}</button>
      <button className="slider-arrow next" type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>{"›"}</button>
      <div className="slider-controls">
        <div>{slides.map((slide, index) => <button type="button" key={slide.id} className={index === activeSlide ? "active" : ""} aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide ? "true" : undefined} onClick={() => showSlide(index)} />)}</div>
        <button className="pause-button" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "Ⅱ"}</button>
      </div>
      {news.length > 0 && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>{news[0].title}</strong><b>→</b></Link>}
      {!news.length && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>2026 applications and campus events</strong><b>→</b></Link>}
    </section>

    {/* ── Trust strip ── */}
    <section className="trust-strip reveal-scale"><span>In partnership with</span><strong>Philippine Christian University</strong><span>Programs undergoing DHERST accreditation</span></section>

    {/* ── Animated stats ── */}
    <section className="stats-row" aria-label="WCC at a glance">
      <div className="stat-item reveal" ref={programCountRef}><span className="stat-number">{programCount}+</span><span className="stat-label">Programs offered</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.15s" }}><span className="stat-number">PCU</span><span className="stat-label">International partner</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}><span className="stat-number">2026</span><span className="stat-label">Now enrolling</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.45s" }}><span className="stat-number">100%</span><span className="stat-label">Faith-centred</span></div>
    </section>

    {/* ── Programs section ── */}
    <section className="section split">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Study at WCC</p><h2>Programs shaped for Papua New Guinea</h2></div>
      <p className="section-copy reveal-right">Build practical skills, strong character and the confidence to serve your community. Our programs connect learning with real experience.</p>
    </section>
    <section className="program-grid reveal">
      {programs.map((program, index) => <article key={program.id || program.title} className="reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.12}s` }}>
        <span>0{index + 1} · {program.award}</span>
        <h3>{program.title}</h3>
        <p>{program.duration}{program.fees ? ` · ${program.fees}` : ""}</p>
        <Link className="anim-underline" to="/programs">View program →</Link>
      </article>)}
    </section>

    {/* ── Banners / posters (from database) ── */}
    {banners.length > 0 && <section className="section banners-section">
      <div className="banners-grid">
        {banners.map((banner, index) => banner.link_url
          ? <a key={banner.id} href={banner.link_url} className="banner-card reveal-scale img-zoom" style={{ transitionDelay: `${index * 0.12}s` }} target={banner.link_url.startsWith("http") ? "_blank" : undefined} rel={banner.link_url.startsWith("http") ? "noreferrer" : undefined}><img src={banner.image_url} alt={banner.title} loading="lazy" /></a>
          : <div key={banner.id} className="banner-card reveal-scale img-zoom" style={{ transitionDelay: `${index * 0.12}s` }}><img src={banner.image_url} alt={banner.title} loading="lazy" /></div>
        )}
      </div>
    </section>}

    {/* ── Testimonials (from database) ── */}
    {testimonials.length > 0 && <section className="section testimonials-section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Student voices</p><h2>What our community says</h2></div>
      <div className="testimonials-grid">
        {testimonials.map((t, index) => <article key={t.id} className="testimonial-card reveal card-lift" style={{ transitionDelay: `${index * 0.15}s` }}>
          <blockquote>"{t.quote}"</blockquote>
          <div className="testimonial-author">
            {t.photo_url ? <img src={t.photo_url} alt={t.name} className="testimonial-photo" /> : <span className="testimonial-initials">{t.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>}
            <div><strong>{t.name}</strong><span>{t.role}</span></div>
          </div>
        </article>)}
      </div>
    </section>}

    {/* ── Quick links (fees, apply) ── */}
    <section className="downloads-strip reveal">
      <Link to="/fees" className="download-item card-lift">
        <span className="download-icon">{"📄"}</span>
        <div><strong>Fee Structure</strong><span className="anim-underline">View fees →</span></div>
      </Link>
      <Link to="/apply" className="download-item card-lift">
        <span className="download-icon">{"📋"}</span>
        <div><strong>Apply Online</strong><span className="anim-underline">Start application →</span></div>
      </Link>
      <Link to="/programs" className="download-item card-lift">
        <span className="download-icon">{"🎓"}</span>
        <div><strong>Programs</strong><span className="anim-underline">Explore programs →</span></div>
      </Link>
      <Link to="/contact" className="download-item card-lift">
        <span className="download-icon">{"📞"}</span>
        <div><strong>Contact Us</strong><span className="anim-underline">Get in touch →</span></div>
      </Link>
    </section>

    {/* ── Campus gallery (from media database) ── */}
    {gallery.length > 0 && <section className="section campus-gallery-section">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Campus life</p><h2>See what life at WCC looks like</h2></div>
      <div className="campus-gallery-grid">
        {gallery.map((item, index) => <div key={item.id} className="campus-gallery-item reveal-scale img-zoom" style={{ transitionDelay: `${index * 0.08}s` }}>
          <img src={item.url} alt={item.alt_text || item.title} loading="lazy" />
        </div>)}
      </div>
      <div style={{ textAlign: "center", marginTop: 30 }}><Link className="button ghost" to="/gallery">View full gallery →</Link></div>
    </section>}

    {/* ── News ── */}
    {news.length > 0 && <section className="home-news-section reveal">
      <div className="home-news-header reveal-left">
        <div><div className="section-line" /><p className="eyebrow">News & Updates</p><h2>Latest from the WCC community</h2></div>
        <Link className="button ghost" to="/news">View all news →</Link>
      </div>
      <div className="home-news-grid">
        {news.map((item, index) => <article key={item.id} className="home-news-card reveal img-zoom card-lift" style={{ transitionDelay: `${index * 0.15}s` }}>
          {item.image_url && <img src={item.image_url} alt="" loading="lazy" />}
          <div className="home-news-card-body">
            <span className="home-news-tag">{item.category || "News"}</span>
            <time>{item.published_at ? new Date(item.published_at).toLocaleDateString("en-PG", { day: "numeric", month: "long", year: "numeric" }) : ""}</time>
            <h3>{item.title}</h3>
            <p>{item.excerpt}</p>
          </div>
        </article>)}
      </div>
    </section>}

    {/* ── CTA ── */}
    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 200, height: 200, top: -40, right: -40, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-ring spin-slow" style={{ width: 100, height: 100, bottom: 20, left: "10%", borderColor: "#ffffff40" }} aria-hidden="true" />
      <p className="eyebrow">Your next chapter</p>
      <h2>A place to learn, belong and make a difference.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/apply">Apply now</Link>
        <Link className="button outline-light" to="/contact">Talk to admissions</Link>
      </div>
    </section>
  </div>;
}
