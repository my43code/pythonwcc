import { Link } from "../services/router";

const programs = ["Early Childhood Education", "Accounting & Finance", "Business Administration"];

export default function HomePage() {
  return <>
    <section className="hero">
      <div><p className="eyebrow">Applications open for 2026</p><h1>Grow in knowledge.<br /><em>Lead with purpose.</em></h1><p className="lead">Internationally aligned tertiary programs, delivered in Port Moresby through a community built on faith, service and excellence.</p><div className="actions"><Link className="button" to="/programs">Explore programs</Link><Link className="button ghost" to="/about">Discover WCC</Link></div></div>
      <div className="hero-card"><span className="verse">Matthew 6:33</span><blockquote>“Seek first the kingdom of God and His righteousness.”</blockquote><div className="hero-stat"><strong>2026</strong><span>Admissions<br />now open</span></div></div>
    </section>
    <section className="trust-strip"><span>In partnership with</span><strong>Philippine Christian University</strong><span>Programs undergoing DHERST accreditation</span></section>
    <section className="section split"><div><p className="eyebrow">Study at WCC</p><h2>Programs shaped for Papua New Guinea</h2></div><p className="section-copy">Build practical skills, strong character and the confidence to serve your community. Our programs connect learning with real experience.</p></section>
    <section className="program-grid">{programs.map((program, index) => <article key={program}><span>0{index + 1}</span><h3>{program}</h3><p>{index ? "Four-year bachelor program" : "Two-year diploma program"}</p><Link to="/programs">View program →</Link></article>)}</section>
    <section className="cta"><p className="eyebrow">Your next chapter</p><h2>A place to learn, belong and make a difference.</h2><Link className="button cream" to="/contact">Talk to admissions</Link></section>
  </>;
}
