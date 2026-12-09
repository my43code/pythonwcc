import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

const slides = [
  { image: "/images/slides/pcu-delegates.jpg", eyebrow: "PCU–WCC partnership", title: "Internationally aligned education, right here in Port Moresby.", copy: "Applications are now open for the 2026 academic year.", alt: "Philippine Christian University delegates welcomed to Waigani Christian College" },
  { image: "/images/slides/leadership-team.jpg", eyebrow: "Christ-centred leadership", title: "A college community committed to your future.", copy: "Learn with people who believe in faith, excellence and service.", alt: "Waigani Christian College leadership team" },
  { image: "/images/slides/students-campus.jpg", eyebrow: "Life at WCC", title: "Grow in knowledge. Lead with purpose.", copy: "Build practical skills and the confidence to serve Papua New Guinea.", alt: "Students walking on the Waigani Christian College campus" },
  { image: "/images/slides/learning-environment.png", eyebrow: "Connected learning", title: "Local study with international opportunity.", copy: "Diploma and bachelor pathways designed for your next chapter.", alt: "Students in a connected university learning environment" },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [programs, setPrograms] = useState([]);
  const [news, setNews] = useState([]);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const revealRef = useScrollReveal({ contentKey: programs });
  const [programCount, programCountRef] = useCountUp(programs.length || 8, 1800);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    api("/programs?limit=3").then(setPrograms).catch(() => {});
    api("/news").then(items => { if (items.length) setNews(items.slice(0, 3)); }).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setHeroTextVisible(true), 300);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  const showSlide = index => { setHeroTextVisible(false); setTimeout(() => setActiveSlide((index + slides.length) % slides.length), 100); };

  return <div ref={revealRef}>
    <section className="home-slider" aria-roledescription="carousel" aria-label="WCC campus highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, index) => <div className={`home-slide ${index === activeSlide ? "active" : ""}`} aria-hidden={index !== activeSlide} key={slide.image}><img src={slide.image} alt={index === activeSlide ? slide.alt : ""} /><div className="home-slide-overlay" /><div className={`home-slide-content ${index === activeSlide && heroTextVisible ? "text-animate-in" : "text-animate-out"}`}><p className="eyebrow anim-fade-down">{slide.eyebrow}</p><h1 className="anim-fade-up"><span className="shimmer-text">{slide.title}</span></h1><p className="anim-fade-up anim-delay-1">{slide.copy}</p><div className="actions anim-fade-up anim-delay-2"><Link className="button gold glow-pulse" to="/programs">Explore programs</Link><Link className="button outline-light" to="/admissions">Admissions information</Link></div></div></div>)}
      <div className="deco-ring float-anim" style={{ width: 120, height: 120, top: "12%", right: "8%", borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-dot float-anim-slow" style={{ width: 10, height: 10, bottom: "25%", right: "15%", background: "var(--yellow)", opacity: 0.25 }} aria-hidden="true" />
      <button className="slider-arrow previous" type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>{"‹"}</button><button className="slider-arrow next" type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>{"›"}</button>
      <div className="slider-controls"><div>{slides.map((slide, index) => <button type="button" key={slide.image} className={index === activeSlide ? "active" : ""} aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide ? "true" : undefined} onClick={() => showSlide(index)} />)}</div><button className="pause-button" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "Ⅱ"}</button></div>
      {news.length > 0 && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>{news[0].title}</strong><b>→</b></Link>}
      {!news.length && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>2026 applications and campus events</strong><b>→</b></Link>}
    </section>

    <section className="trust-strip reveal-scale"><span>In partnership with</span><strong>Philippine Christian University</strong><span>Programs undergoing DHERST accreditation</span></section>

    <section className="stats-row" aria-label="WCC at a glance">
      <div className="stat-item reveal" ref={programCountRef}><span className="stat-number">{programCount}+</span><span className="stat-label">Programs offered</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.15s" }}><span className="stat-number">PCU</span><span className="stat-label">International partner</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}><span className="stat-number">2026</span><span className="stat-label">Now enrolling</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.45s" }}><span className="stat-number">100%</span><span className="stat-label">Faith-centred</span></div>
    </section>

    <section className="section split">
      <div className="reveal-left"><div className="section-line" /><p className="eyebrow">Study at WCC</p><h2>Programs shaped for Papua New Guinea</h2></div>
      <p className="section-copy reveal-right">Build practical skills, strong character and the confidence to serve your community. Our programs connect learning with real experience.</p>
    </section>

    <section className="program-grid reveal">{programs.map((program, index) => <article key={program.id || program.title} className="reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.12}s` }}><span>0{index + 1} · {program.award}</span><h3>{program.title}</h3><p>{program.duration}</p><Link className="anim-underline" to="/programs">View program →</Link></article>)}</section>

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

    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 200, height: 200, top: -40, right: -40, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-ring spin-slow" style={{ width: 100, height: 100, bottom: 20, left: "10%", borderColor: "#ffffff40" }} aria-hidden="true" />
      <p className="eyebrow">Your next chapter</p><h2>A place to learn, belong and make a difference.</h2><Link className="button cream glow-pulse" to="/contact">Talk to admissions</Link>
    </section>
  </div>;
}
