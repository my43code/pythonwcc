import { useEffect, useRef, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";
import useTypewriter from "../hooks/useTypewriter";
import useMouseParallax from "../hooks/useMouseParallax";
import useTextScramble from "../hooks/useTextScramble";

const fallbackSlides = [
  { id: "f1", image_url: "/images/slides/pcu-delegates.jpg", eyebrow: "PCU–WCC partnership", heading: "Internationally aligned education, right here in Port Moresby.", description: "Applications are now open for the 2027 academic year.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f2", image_url: "/images/slides/leadership-team.jpg", eyebrow: "Christ-centred leadership", heading: "A college community committed to your future.", description: "Learn with people who believe in faith, excellence and service.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f3", image_url: "/images/slides/students-campus.jpg", eyebrow: "Life at WCC", heading: "Grow in knowledge. Lead with purpose.", description: "Build practical skills and the confidence to serve Papua New Guinea.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
  { id: "f4", image_url: "/images/slides/learning-environment.png", eyebrow: "Connected learning", heading: "Local study with international opportunity.", description: "Diploma and bachelor pathways designed for your next chapter.", button_text: "Explore programs", button_url: "/programs", button2_text: "Admissions information", button2_url: "/admissions" },
];

const defaultWhyCards = [
  { icon: "🎓", title: "Internationally Recognised Degrees", content: "Study programs delivered through Philippine Christian University — your qualification is recognised beyond Papua New Guinea." },
  { icon: "✝️", title: "Christ-Centred Values", content: "Every program is grounded in faith, integrity and service. We develop the whole person, not just the professional." },
  { icon: "💰", title: "Affordable Tuition", content: "Transparent, structured fees designed for PNG families. Flexible payment options and no hidden costs." },
  { icon: "🏛️", title: "Modern Campus Facilities", content: "Purpose-built classrooms, a conference centre, computer labs and student spaces in the heart of Waigani." },
  { icon: "👨‍🏫", title: "Experienced Faculty", content: "Learn from qualified lecturers with real-world experience across education, business, theology and technology." },
  { icon: "🤝", title: "Industry Partnerships", content: "We connect students with churches, businesses and organisations for practical learning and future employment." },
];

const defaultFaqItems = [
  { title: "What programs does WCC offer?", content: "WCC offers diploma and bachelor degree programs in areas including Education, Business Management, Information Technology, Theology and Community Development — all delivered through our partnership with Philippine Christian University (PCU)." },
  { title: "How do I apply?", content: "You can apply online through our website or download a paper application form. You'll need your Grade 12 results, a personal statement and guardian details. Visit the Apply page for the full process." },
  { title: "What are the entry requirements?", content: "Applicants must have completed Grade 12 (or equivalent) with a minimum GPA that varies by program. Mature-age entry is available for students who have been out of school for two or more years." },
  { title: "Is WCC accredited?", content: "WCC's programs are delivered through Philippine Christian University (PCU), which is internationally recognised. Our programs are undergoing accreditation with Papua New Guinea's Department of Higher Education, Research, Science and Technology (DHERST)." },
  { title: "What are the fees and payment options?", content: "Fees vary by program and are structured per semester. We offer instalment plans so families can spread the cost. Visit the Fee Structure page for a full breakdown by program." },
  { title: "Where is WCC located?", content: "Waigani Christian College is located in Waigani, Port Moresby, National Capital District, Papua New Guinea. We are accessible by public transport and have on-campus parking." },
];

export default function HomePage() {
  const [slides, setSlides] = useState(fallbackSlides);
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [programs, setPrograms] = useState([]);
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [banners, setBanners] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [staff, setStaff] = useState([]);
  const [whyCards, setWhyCards] = useState(defaultWhyCards);
  const [faqItems, setFaqItems] = useState(defaultFaqItems);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const revealRef = useScrollReveal({ contentKey: `${programs.length}-${slides.length}-${testimonials.length}-${staff.length}` });
  const [programCount, programCountRef] = useCountUp(programs.length || 8, 1800);
  const [staffCount, staffCountRef] = useCountUp(staff.length || 15, 1600);
  const [heroParallaxRef, heroOffset] = useMouseParallax(25);
  const [typewriterText] = useTypewriter(["Faith-centred education", "International degrees", "Your future starts here", "Enrol for 2027"], { speed: 50, pause: 2500 });
  const [whyTitle, whyTitleRef] = useTextScramble("A tertiary experience built for Papua New Guinea");
  const touchStart = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  useEffect(() => {
    api("/slides").then(data => { if (data.length) setSlides(data); }).catch(() => {});
    api("/programs").then(setPrograms).catch(() => {});
    api("/news").then(items => { if (items.length) setNews(items.slice(0, 3)); }).catch(() => {});
    api("/events").then(items => { if (items.length) setEvents(items.slice(0, 3)); }).catch(() => {});
    api("/testimonials").then(data => setTestimonials(data.slice(0, 6))).catch(() => {});
    api("/banners").then(data => setBanners(data.filter(b => b.placement === "homepage" || b.placement === "all"))).catch(() => {});
    api("/media?limit=8").then(data => setGallery(data.filter(m => m.media_type === "image").slice(0, 8))).catch(() => {});
    api("/staff").then(data => setStaff(data.slice(0, 4))).catch(() => {});
    api("/page-sections?page_slug=home").then(sections => {
      const cards = sections.filter(s => s.section_type === "card");
      const faqs = sections.filter(s => s.section_type === "feature");
      if (cards.length) setWhyCards(cards);
      if (faqs.length) setFaqItems(faqs);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setHeroTextVisible(true), 300);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  const showSlide = index => { setHeroTextVisible(false); setTimeout(() => setActiveSlide((index + slides.length) % slides.length), 100); };

  const handleTouchStart = e => { touchStart.current = e.touches[0].clientX; };
  const handleTouchEnd = e => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) showSlide(diff > 0 ? activeSlide + 1 : activeSlide - 1);
    touchStart.current = null;
  };

  return <div ref={revealRef}>
    {/* ── Hero carousel ── */}
    <section className="home-slider" ref={heroParallaxRef} aria-roledescription="carousel" aria-label="WCC campus highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      {slides.map((slide, index) => <div className={`home-slide ${index === activeSlide ? "active" : ""}`} aria-hidden={index !== activeSlide} key={slide.id}>
        {slide.image_url && <img src={slide.image_url} alt={index === activeSlide ? slide.heading : ""} style={index === activeSlide ? { transform: `scale(1.08) translate(${heroOffset.x * 0.3}px, ${heroOffset.y * 0.3}px)` } : undefined} />}
        <div className="home-slide-overlay" />
        <div className={`home-slide-content ${index === activeSlide && heroTextVisible ? "text-animate-in" : "text-animate-out"}`} style={index === activeSlide ? { transform: `translate(${heroOffset.x * -0.5}px, ${heroOffset.y * -0.5}px)` } : undefined}>
          <p className="eyebrow anim-fade-down">{slide.eyebrow}</p>
          <h1 className="anim-fade-up"><span className="shimmer-text">{slide.heading}</span></h1>
          <p className="anim-fade-up anim-delay-1">{slide.description}</p>
          <div className="actions anim-fade-up anim-delay-2">
            {slide.button_text && <Link className="button gold glow-pulse hero-cta-ring" to={slide.button_url || "/programs"}>{slide.button_text}</Link>}
            {slide.button2_text && <Link className="button outline-light" to={slide.button2_url || "/admissions"}>{slide.button2_text}</Link>}
          </div>
        </div>
      </div>)}
      <div className="deco-ring float-anim" style={{ width: 120, height: 120, top: "12%", right: "8%", borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-ring spin-slow" style={{ width: 80, height: 80, bottom: "18%", right: "5%", borderColor: "rgba(246,185,22,0.3)" }} aria-hidden="true" />
      <div className="deco-dot float-anim-slow" style={{ width: 10, height: 10, bottom: "25%", right: "15%", background: "var(--yellow)", opacity: 0.25 }} aria-hidden="true" />
      <div className="deco-dot float-anim" style={{ width: 6, height: 6, top: "30%", left: "12%", background: "rgba(255,255,255,0.2)" }} aria-hidden="true" />
      <div className="slide-counter" aria-hidden="true"><strong>{String(activeSlide + 1).padStart(2, "0")}</strong> / {String(slides.length).padStart(2, "0")}</div>
      <div className="hero-deco-line" aria-hidden="true" />
      <span className="swipe-hint">Swipe</span>
      <button className="slider-arrow previous" type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>{"‹"}</button>
      <button className="slider-arrow next" type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>{"›"}</button>
      <div className="slider-controls">
        <div>{slides.map((slide, index) => <button type="button" key={slide.id} className={index === activeSlide ? "active" : ""} aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide ? "true" : undefined} onClick={() => showSlide(index)} />)}</div>
        <button className="pause-button" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "Ⅱ"}</button>
      </div>
      {news.length > 0 && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>{news[0].title}</strong><b>→</b></Link>}
      {!news.length && <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>2027 applications and campus events</strong><b>→</b></Link>}
    </section>

    {/* ── Trust strip ── */}
    <section className="trust-strip reveal-scale">
      <span><span className="pulse-dot" />In partnership with</span><strong>Philippine Christian University</strong>
      <span className="trust-divider" aria-hidden="true">|</span>
      <span>Programs undergoing DHERST accreditation</span>
      <span className="trust-divider" aria-hidden="true">|</span>
      <span>Waigani, Port Moresby</span>
    </section>
    {/* ── Typewriter strip ── */}
    <div className="gradient-line" aria-hidden="true" />
    <div className="typewriter-strip" style={{ textAlign: "center", padding: "18px 20px", background: "var(--cream)", fontSize: 14, fontWeight: 700, color: "var(--red)", letterSpacing: "0.03em" }}>
      {typewriterText}<span className="tw-cursor" aria-hidden="true" />
    </div>

    {/* ── Animated stats ── */}
    <section className="stats-row watermark particles" data-watermark="2027" aria-label="WCC at a glance">
      <div className="stat-item reveal" ref={programCountRef}><span className="stat-number">{programCount}+</span><span className="stat-label">Programs offered</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.15s" }} ref={staffCountRef}><span className="stat-number">{staffCount}+</span><span className="stat-label">Faculty & staff</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}><span className="stat-number">2027</span><span className="stat-label">Now enrolling</span></div>
      <div className="stat-item reveal" style={{ transitionDelay: "0.45s" }}><span className="stat-number">100%</span><span className="stat-label">Faith-centred</span></div>
    </section>

    {/* ── Why choose WCC ── */}
    <section className="section why-section watermark parallax-bg morph-bg" data-watermark="Excellence">
      <div className="split">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Why Choose WCC</p><h2 ref={whyTitleRef}>{whyTitle}</h2></div>
        <p className="section-copy reveal-right">We combine the credibility of an international university partnership with the heart of a Christ-centred learning community. Your education here equips you for a career and a calling.</p>
      </div>
      <div className="why-grid stagger-children reveal">
        {whyCards.map((card, index) => <article key={card.id || card.title} className="why-card card-lift card-shine card-glow tilt-hover-3d">
          {card.icon && <span className="why-icon">{card.icon}</span>}
          {card.image_url && <div className="why-card-image img-zoom img-shimmer"><img src={card.image_url} alt={card.title} /></div>}
          <h3>{card.title}</h3>
          <p>{card.content}</p>
        </article>)}
      </div>
    </section>

    {/* ── Programs section ── */}
    <div className="section-separator" aria-hidden="true" />
    <section className="section split">
      <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Study at WCC</p><h2>Programs shaped for Papua New Guinea</h2></div>
      <p className="section-copy reveal-right">Build practical skills, strong character and the confidence to serve your community. Our programs connect learning with real experience.</p>
    </section>
    <section className="program-grid stagger-children reveal">
      {programs.slice(0, 6).map((program, index) => <article key={program.id || program.title} className="card-lift card-shine card-glow tilt-hover">
        <span>0{index + 1} · {program.award}</span>
        <h3>{program.title}</h3>
        <p>{program.duration}{program.fees ? ` · ${program.fees}` : ""}</p>
        {program.summary && <p className="program-summary-text">{program.summary}</p>}
        <Link className="anim-underline" to="/programs">View program <span className="feature-arrow">→</span></Link>
      </article>)}
    </section>
    {programs.length > 0 && <div className="section-cta-row reveal"><Link className="button hover-grow" to="/programs">View all {programs.length} programs →</Link><Link className="button ghost hover-grow" to="/fees">See fee structure</Link></div>}

    {/* ── Banners / posters ── */}
    {banners.length > 0 && <section className="section banners-section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Announcements</p><h2>Latest from WCC</h2></div>
      <div className="banners-grid">
        {banners.map((banner, index) => banner.link_url
          ? <a key={banner.id} href={banner.link_url} className="banner-card reveal-scale img-zoom" style={{ transitionDelay: `${index * 0.12}s` }} target={banner.link_url.startsWith("http") ? "_blank" : undefined} rel={banner.link_url.startsWith("http") ? "noreferrer" : undefined}><img src={banner.image_url} alt={banner.title} loading="lazy" /></a>
          : <div key={banner.id} className="banner-card reveal-scale img-zoom" style={{ transitionDelay: `${index * 0.12}s` }}><img src={banner.image_url} alt={banner.title} loading="lazy" /></div>
        )}
      </div>
    </section>}

    {/* ── Testimonials ── */}
    {testimonials.length > 0 && <section className="section testimonials-section watermark gradient-mesh" data-watermark="Voices">
      <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Student voices</p><h2>What our community says</h2></div>
      <div className="testimonials-grid stagger-children reveal">
        {testimonials.map((t) => <article key={t.id} className="testimonial-card card-lift card-glow">
          <blockquote>"{t.quote}"</blockquote>
          <div className="testimonial-author">
            {t.photo_url ? <img src={t.photo_url} alt={t.name} className="testimonial-photo" /> : <span className="testimonial-initials">{t.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>}
            <div><strong>{t.name}</strong><span>{t.role}</span></div>
          </div>
        </article>)}
      </div>
    </section>}

    {/* ── Leadership preview ── */}
    <div className="section-separator" aria-hidden="true" />
    {staff.length > 0 && <section className="section staff-preview-section parallax-bg dots-bg">
      <div className="split">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Our People</p><h2>Meet the team leading WCC</h2></div>
        <p className="section-copy reveal-right">Our leadership team brings together experienced educators, administrators and church leaders dedicated to building the next generation of Papua New Guinea's professionals.</p>
      </div>
      <div className="staff-preview-grid stagger-children reveal">
        {staff.map((person) => <article key={person.id} className="staff-preview-card card-lift card-glow">
          <div className="staff-preview-photo img-zoom img-shimmer">
            {person.photo_url ? <img src={person.photo_url} alt={person.name} /> : <span>{person.name.split(" ").map(p => p[0]).slice(0, 2).join("")}</span>}
          </div>
          <div className="staff-preview-info">
            <strong>{person.name}</strong>
            <span>{person.title}</span>
            {person.position && <span className="staff-preview-dept">{person.position}</span>}
          </div>
        </article>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost hover-grow" to="/leadership">Meet the full team →</Link></div>
    </section>}

    {/* ── Quick links ── */}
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

    {/* ── Campus gallery ── */}
    {gallery.length > 0 && <section className="section campus-gallery-section watermark morph-bg" data-watermark="Campus">
      <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Campus life</p><h2>See what life at WCC looks like</h2></div>
      <div className="campus-gallery-grid campus-gallery-grid-8 stagger-children reveal">
        {gallery.map((item, index) => <div key={item.id} className={`campus-gallery-item img-zoom img-shimmer${index === 0 ? " campus-gallery-featured" : ""}`}>
          <img src={item.url} alt={item.alt_text || item.title} loading="lazy" />
          {item.title && <span className="gallery-overlay-title">{item.title}</span>}
        </div>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost hover-grow" to="/gallery">View full gallery →</Link></div>
    </section>}

    {/* ── News + Events side by side ── */}
    <div className="section-separator" aria-hidden="true" />
    <section className="home-news-events-section particles dots-bg">
      {news.length > 0 && <div className="home-news-col">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">News & Updates</p><h2>Latest from the WCC community</h2></div>
        <div className="home-news-stack">
          {news.map((item, index) => <article key={item.id} className="home-news-card-hz reveal card-lift" style={{ transitionDelay: `${index * 0.12}s` }}>
            {item.image_url && <img src={item.image_url} alt="" loading="lazy" />}
            <div className="home-news-card-body">
              <span className="home-news-tag">{item.category || "News"}</span>
              <time>{item.published_at ? new Date(item.published_at).toLocaleDateString("en-PG", { day: "numeric", month: "long", year: "numeric" }) : ""}</time>
              <h3>{item.title}</h3>
              <p>{item.excerpt}</p>
            </div>
          </article>)}
        </div>
        <Link className="button ghost" to="/news" style={{ marginTop: 20 }}>View all news →</Link>
      </div>}
      {events.length > 0 && <div className="home-events-col">
        <div className="reveal-right"><div className="section-line" /><p className="eyebrow">Upcoming Events</p><h2>Mark your calendar</h2></div>
        <div className="home-events-stack">
          {events.map((event, index) => <article key={event.id} className="home-event-card reveal card-lift" style={{ transitionDelay: `${index * 0.12}s` }}>
            <div className="home-event-date">
              <strong>{new Date(event.starts_at).toLocaleDateString("en-PG", { day: "2-digit" })}</strong>
              <span>{new Date(event.starts_at).toLocaleDateString("en-PG", { month: "short" })}</span>
            </div>
            <div>
              <h3>{event.title}</h3>
              <p>{event.venue || "Waigani Christian College"}</p>
            </div>
          </article>)}
        </div>
        <Link className="button ghost" to="/news" style={{ marginTop: 20 }}>View all events →</Link>
      </div>}
      {!news.length && !events.length && <div className="home-news-col">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">News & Updates</p><h2>Latest from the WCC community</h2></div>
        <div className="public-empty compact"><p>News and events published from the admin dashboard will appear here.</p></div>
      </div>}
    </section>

    {/* ── FAQ accordion ── */}
    <section className="section faq-section watermark parallax-bg gradient-mesh" data-watermark="FAQ">
      <div className="split">
        <div className="reveal-left"><div className="section-line-gradient" /><p className="eyebrow">Frequently Asked Questions</p><h2>Everything you need to know</h2></div>
        <p className="section-copy reveal-right">Find answers to the most common questions about studying at WCC. For anything else, our admissions team is happy to help.</p>
      </div>
      <div className="faq-list">
        {faqItems.map((item, index) => <div key={item.id || index} className={`faq-item reveal${openFaq === index ? " faq-open" : ""}`} style={{ transitionDelay: `${index * 0.08}s` }}>
          <button type="button" className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
            <span>{item.title}</span>
            <span className="faq-toggle" aria-hidden="true">{openFaq === index ? "−" : "+"}</span>
          </button>
          <div className="faq-answer"><p>{item.content}</p></div>
        </div>)}
      </div>
      <div className="section-cta-row reveal"><Link className="button ghost hover-grow" to="/contact">Still have questions? Contact us →</Link></div>
    </section>

    {/* ── CTA ── */}
    <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 200, height: 200, top: -40, right: -40, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <div className="deco-ring spin-slow" style={{ width: 100, height: 100, bottom: 20, left: "10%", borderColor: "#ffffff40" }} aria-hidden="true" />
      <div className="deco-dot float-anim-slow" style={{ width: 14, height: 14, top: "30%", left: "25%", background: "#ffffff20" }} aria-hidden="true" />
      <div className="deco-dot float-anim" style={{ width: 8, height: 8, bottom: "15%", right: "20%", background: "#ffffff15" }} aria-hidden="true" />
      <p className="eyebrow">Your next chapter</p>
      <h2 className="glow-text">A place to learn, belong and make a difference.</h2>
      <p className="cta-subtitle">Join a growing community of students choosing faith-centred education in Papua New Guinea.</p>
      <div className="actions">
        <Link className="button cream glow-pulse hover-grow" to="/apply">Apply now</Link>
        <Link className="button outline-light hover-grow" to="/fees">View fee structure</Link>
        <Link className="button outline-light hover-grow" to="/contact">Talk to admissions</Link>
      </div>
    </section>
  </div>;
}
