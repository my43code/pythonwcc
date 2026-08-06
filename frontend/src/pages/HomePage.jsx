import { useEffect, useState } from "react";
import { Link } from "../services/router";

const slides = [
  { image: "/images/campus/delegates.jpg", eyebrow: "PCU × WCC partnership", title: "A new era of tertiary education in Papua New Guinea", alt: "PCU delegates welcomed to Waigani Christian College" },
  { image: "/images/campus/leadership.jpg", eyebrow: "People with purpose", title: "Leadership committed to every student’s future", alt: "Waigani Christian College leadership team" },
  { image: "/images/campus/campus-walk.jpg", eyebrow: "Life at WCC", title: "A welcoming campus where faith and learning grow together", alt: "Students walking on the Waigani Christian College campus" },
  { image: "/images/campus/pcu-classroom.png", eyebrow: "Globally connected", title: "Study internationally aligned programs from Port Moresby", alt: "Students in the Philippine Christian University learning environment" },
];

const programs = [
  ["Diploma", "Early Childhood Education", "2 years"],
  ["Bachelor", "Accounting & Finance", "4 years"],
  ["Bachelor", "Business Administration", "4 years"],
];

const campusMoments = [
  ["/images/campus/health-lab.jpg", "Smart learning environment", "tall"],
  ["/images/campus/leadership.jpg", "Leadership ready to welcome new students", "wide"],
  ["/images/campus/campus-walk.jpg", "Students introduced to new opportunities", ""],
  ["/images/campus/conference-room.jpg", "Conference and seminar facilities", ""],
  ["/images/campus/pcu-classroom.png", "Study through Philippine Christian University", "wide"],
  ["/images/campus/learning-environment.jpg", "Learning and growing with peers", ""],
  ["/images/campus/career-talk.jpg", "Career talk for Grade 12 students", ""],
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [storyFilter, setStoryFilter] = useState("all");

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide(current => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];
  return <>
    <section className="campus-slider" aria-label="Campus highlights">
      <img src={slide.image} alt={slide.alt} />
      <div className="slider-shade" />
      <div className="slider-content"><p className="eyebrow">{slide.eyebrow}</p><h1>{slide.title}</h1><div className="actions"><Link className="button gold" to="/programs">Explore programs</Link><Link className="button outline-light" to="/news">News & announcements</Link></div></div>
      <div className="slide-dots">{slides.map((item, index) => <button key={item.image} className={index === activeSlide ? "active" : ""} aria-label={`Show slide ${index + 1}`} onClick={() => setActiveSlide(index)} />)}</div>
      <Link className="slider-news" to="/news"><span>Latest</span><strong>Events and announcements</strong><b>→</b></Link>
    </section>

    <section className="home-welcome">
      <div className="welcome-heading"><p className="eyebrow">Welcome to WCC tertiary education</p><h2>Your second chance can become your strongest beginning.</h2></div>
      <div className="welcome-copy"><p>Philippine Christian University, in partnership with Waigani Christian College—which is progressing toward Papua New Guinea Christian Institute of Higher Education—is accepting applications for the 2026 academic year.</p><p>This collaboration gives students access to quality, internationally aligned education while studying in Port Moresby. Current partnership programs are undergoing formal accreditation with DHERST.</p><div className="welcome-points"><span>✓ Past and present Grade 12 students</span><span>✓ Diploma and bachelor pathways</span><span>✓ Faith-centred learning community</span></div></div>
      <aside className="admission-panel"><span className="panel-year">2026</span><p className="eyebrow">Admissions are open</p><h3>Before you apply</h3><p>Read the eligibility checklist, review the FAQs and prepare your application documents.</p><Link className="button gold" to="/contact">Application information</Link><small>Applications: info@wcc.ac.pg</small></aside>
    </section>

    <section className="partnership-band"><span>Academic partnership</span><strong>Philippine Christian University</strong><i /> <span>Local campus</span><strong>Waigani Christian College</strong><i /> <span>Accreditation pathway</span><strong>DHERST</strong></section>

    <section className="section programs-intro"><div><p className="eyebrow">Academic programs</p><h2>Study for a future that serves PNG.</h2></div><div><p>Our courses combine academic learning, practical preparation and community engagement.</p><Link to="/programs">View all nine programs →</Link></div></section>
    <section className="program-grid homepage-programs">{programs.map(([award, name, duration], index) => <article key={name}><span>0{index + 1} · {award}</span><h3>{name}</h3><p>{duration} · Full-time study</p><Link to="/programs">Program details →</Link></article>)}</section>

    <section className="connect-section">
      <div className="connect-intro"><p className="eyebrow">Connect with WCC</p><h2>Take the next step.</h2><p>Scan a code with your phone to follow current updates or register your interest in studying with us.</p></div>
      <article className="qr-card"><img src="/images/campus/facebook-qr.png" alt="QR code for the WCC Facebook page" /><div><span>Join us</span><h3>Follow WCC on Facebook</h3><p>Announcements, application notices and campus moments.</p></div></article>
      <article className="qr-card"><img src="/images/campus/interest-qr.png" alt="QR code for the expression of interest form" /><div><span>2026 intake</span><h3>Expression of interest</h3><p>Tell our admissions team which program interests you.</p></div></article>
    </section>

    <section className="announcement-section"><div className="section-label"><p className="eyebrow">Latest announcement and events</p><Link to="/news">View all news →</Link></div><article className="announcement-feature"><div className="announcement-image"><img src="/images/campus/delegates.jpg" alt="PCU delegates at Waigani Christian College" /><span>Institutional milestone</span></div><div><time>2026 academic year</time><h2>WCC and Philippine Christian University open new tertiary pathways in Port Moresby.</h2><p>The partnership makes internationally aligned degree programs accessible locally and expands opportunities for Papua New Guinea’s school leavers.</p><Link className="button" to="/news">Read the announcement</Link></div></article></section>

    <section className="campus-life"><div className="section-heading"><div><p className="eyebrow">Life around campus</p><h2>Learning happens everywhere.</h2></div><p>Recent moments from classrooms, student life and community engagement show what makes the WCC campus vibrant.</p></div><div className="campus-mosaic">{campusMoments.map(([image, caption, size]) => <figure className={size} key={image}><img src={image} alt={caption} loading="lazy" /><figcaption>{caption}</figcaption></figure>)}</div></section>

    <section className="stories-section"><div><p className="eyebrow">Stories in photos & videos</p><h2>See the heartbeat of WCC.</h2><p>Student experiences, campus progress and community celebrations—captured by the WCC communications team.</p><div className="filter-buttons">{["all", "images", "videos"].map(filter => <button className={storyFilter === filter ? "active" : ""} key={filter} onClick={() => setStoryFilter(filter)}>{filter}</button>)}</div></div><div className="story-preview">{storyFilter === "videos" ? <div className="story-empty"><span>▶</span><h3>Video stories</h3><p>Videos published through the admin media library will appear here.</p></div> : <><img src="/images/campus/career-talk.jpg" alt="WCC career talk for Grade 12 students" /><div className="story-caption"><span>Campus gallery</span><h3>Preparing Grade 12 students for their next chapter</h3></div></>}</div></section>

    <section className="cta"><p className="eyebrow">Applications open for 2026</p><h2>Begin your learning journey at Waigani Christian College.</h2><div className="actions"><Link className="button cream" to="/contact">Talk to admissions</Link><Link className="button outline-light" to="/programs">Explore programs</Link></div></section>
  </>;
}
