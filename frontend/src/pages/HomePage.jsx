import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";

const slides = [
  { image: "/images/slides/pcu-delegates.jpg", eyebrow: "PCU–WCC partnership", title: "Internationally aligned education, right here in Port Moresby.", copy: "Applications are now open for the 2026 academic year.", alt: "Philippine Christian University delegates welcomed to Waigani Christian College" },
  { image: "/images/slides/leadership-team.jpg", eyebrow: "Christ-centred leadership", title: "A college community committed to your future.", copy: "Learn with people who believe in faith, excellence and service.", alt: "Waigani Christian College leadership team" },
  { image: "/images/slides/students-campus.jpg", eyebrow: "Life at WCC", title: "Grow in knowledge. Lead with purpose.", copy: "Build practical skills and the confidence to serve Papua New Guinea.", alt: "Students walking on the Waigani Christian College campus" },
  { image: "/images/slides/learning-environment.png", eyebrow: "Connected learning", title: "Local study with international opportunity.", copy: "Diploma and bachelor pathways designed for your next chapter.", alt: "Students in a connected university learning environment" },
];

const fallbackPrograms = [{ id: 1, title: "Early Childhood Education", award: "Diploma", duration: "2 years" }, { id: 2, title: "Accounting & Finance", award: "Bachelor", duration: "4 years" }, { id: 3, title: "Business Administration", award: "Bachelor", duration: "4 years" }];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [programs, setPrograms] = useState(fallbackPrograms);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => { api("/programs").then(items => { if (items.length) setPrograms(items.slice(0, 3)); }).catch(() => {}); }, []);

  const showSlide = index => setActiveSlide((index + slides.length) % slides.length);
  return <>
    <section className="home-slider" aria-roledescription="carousel" aria-label="WCC campus highlights" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, index) => <div className={`home-slide ${index === activeSlide ? "active" : ""}`} aria-hidden={index !== activeSlide} key={slide.image}><img src={slide.image} alt={index === activeSlide ? slide.alt : ""} /><div className="home-slide-overlay" /><div className="home-slide-content"><p className="eyebrow">{slide.eyebrow}</p><h1>{slide.title}</h1><p>{slide.copy}</p><div className="actions"><Link className="button gold" to="/programs">Explore programs</Link><Link className="button outline-light" to="/admissions">Admissions information</Link></div></div></div>)}
      <button className="slider-arrow previous" type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>‹</button><button className="slider-arrow next" type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}>›</button>
      <div className="slider-controls"><div>{slides.map((slide, index) => <button type="button" key={slide.image} className={index === activeSlide ? "active" : ""} aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide ? "true" : undefined} onClick={() => showSlide(index)} />)}</div><button className="pause-button" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>{paused ? "▶" : "Ⅱ"}</button></div>
      <Link className="slider-announcement" to="/news"><span>Latest announcement</span><strong>2026 applications and campus events</strong><b>→</b></Link>
    </section>
    <section className="trust-strip"><span>In partnership with</span><strong>Philippine Christian University</strong><span>Programs undergoing DHERST accreditation</span></section>
    <section className="section split"><div><p className="eyebrow">Study at WCC</p><h2>Programs shaped for Papua New Guinea</h2></div><p className="section-copy">Build practical skills, strong character and the confidence to serve your community. Our programs connect learning with real experience.</p></section>
    <section className="program-grid">{programs.map((program, index) => <article key={program.id || program.title}><span>0{index + 1} · {program.award}</span><h3>{program.title}</h3><p>{program.duration}</p><Link to="/programs">View program →</Link></article>)}</section>
    <section className="cta"><p className="eyebrow">Your next chapter</p><h2>A place to learn, belong and make a difference.</h2><Link className="button cream" to="/contact">Talk to admissions</Link></section>
  </>;
}
