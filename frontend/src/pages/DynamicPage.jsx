import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";
import useScrollReveal from "../hooks/useScrollReveal";

const slugExtras = {
  overview: {
    values: [
      { icon: "✝️", title: "Faith", text: "Christ-centred education that shapes character, strengthens families and builds servant leaders for Papua New Guinea." },
      { icon: "📖", title: "Excellence", text: "Rigorous academic programs delivered through an international university partnership with qualified faculty." },
      { icon: "🤝", title: "Service", text: "Every graduate is prepared to serve their community, their church and their nation with competence and compassion." },
      { icon: "🌏", title: "Unity", text: "We welcome students from every province and denomination, united in the pursuit of learning and purpose." },
    ],
    cta: { eyebrow: "Join us", heading: "Discover what makes WCC different.", buttons: [["Explore programs", "/programs"], ["Apply now", "/apply"]] },
  },
  "vision-mission": {
    cards: [
      { label: "Vision", text: "To be a leading Christ-centred tertiary institution in Papua New Guinea, developing transformational leaders who value unity in diversity and pursue academic excellence." },
      { label: "Mission", text: "To provide accessible, quality higher education grounded in Christian values that equips students spiritually, academically and professionally to serve their communities and nation." },
      { label: "Motto", text: "\"But seek ye first the kingdom of God, and His righteousness; and all these things shall be added unto you.\" — Matthew 6:33" },
    ],
    goals: [
      "Deliver internationally recognised diploma and bachelor degree programs through the PCU partnership.",
      "Nurture spiritual growth and Christian character in every student.",
      "Provide affordable and accessible tertiary education for Papua New Guinean families.",
      "Equip graduates with practical skills and professional competence for the workforce.",
      "Foster a diverse, inclusive and respectful campus community.",
      "Engage with churches, communities and industry partners to serve the nation.",
    ],
    cta: { eyebrow: "Live the mission", heading: "Be part of a college built on purpose.", buttons: [["Meet the team", "/leadership"], ["Our history", "/history"]] },
  },
  history: {
    timeline: [
      { year: "2015", title: "The vision is born", text: "Church leaders in Port Moresby identify the need for a Christ-centred tertiary college serving Papua New Guinean students who deserve another chance at education." },
      { year: "2017", title: "WCC is established", text: "Waigani Christian College is formally registered and begins preparing its campus, curriculum and governance structures in Waigani, NCD." },
      { year: "2019", title: "PCU partnership signed", text: "WCC signs a memorandum of understanding with Philippine Christian University to deliver internationally recognised diploma and bachelor programs." },
      { year: "2021", title: "First students enrol", text: "The inaugural cohort of students begins classes in Education, Business Management and Theology, marking a milestone for the college." },
      { year: "2023", title: "Campus expansion", text: "New classrooms, a conference centre and improved facilities open to serve a growing student body. Additional programs in IT and Community Development launch." },
      { year: "2025", title: "DHERST accreditation progress", text: "WCC advances through the national accreditation process with the Department of Higher Education, Research, Science and Technology." },
      { year: "2027", title: "Looking ahead", text: "Applications are open for the new academic year with expanded program offerings, more faculty and plans for a second campus." },
    ],
    cta: { eyebrow: "Be part of the story", heading: "The best chapters are still being written.", buttons: [["Apply now", "/apply"], ["Meet the leadership", "/leadership"]] },
  },
  "director-message": {
    cta: { eyebrow: "Connect with WCC", heading: "The Director and leadership team welcome your enquiry.", buttons: [["Contact us", "/contact"], ["Leadership team", "/leadership"]] },
  },
  admissions: {
    steps: [
      { num: "01", title: "Choose your program", text: "Browse our diploma and bachelor programs. Check the entry requirements and fee structure for the program you're interested in." },
      { num: "02", title: "Prepare your documents", text: "You'll need your Grade 12 results (or equivalent), a certified copy of your ID, a passport-size photo and your personal statement." },
      { num: "03", title: "Submit your application", text: "Apply online through the WCC website or download and submit a paper application form to the admissions office." },
      { num: "04", title: "Receive your offer", text: "The admissions team reviews applications and contacts successful candidates with an offer letter and enrolment instructions." },
    ],
    requirements: [
      "Completed Grade 12 with a minimum GPA (varies by program)",
      "Certified copy of Grade 12 results or academic transcript",
      "National ID card or birth certificate",
      "Passport-size photo",
      "Personal statement or letter of intent",
      "Guardian or parent consent (for applicants under 18)",
    ],
    dates: [
      ["Applications open", "October 2026"],
      ["Early bird deadline", "January 2027"],
      ["Standard deadline", "February 2027"],
      ["Late applications", "Subject to availability"],
      ["Orientation week", "March 2027"],
      ["Classes begin", "March 2027"],
    ],
    cta: { eyebrow: "Start now", heading: "Don't wait — secure your place at WCC.", buttons: [["Apply online", "/apply"], ["Download forms", "/apply"], ["View fees", "/fees"]] },
  },
  "e-learning": {
    features: [
      { icon: "💻", title: "PCU MyPortal", text: "Access your course materials, grades and academic records through Philippine Christian University's online student portal.", link: "https://myportal.pcu.edu.ph" },
      { icon: "📚", title: "PCU Bluebook LMS", text: "Complete coursework, submit assignments and participate in online discussions through the Bluebook learning management system.", link: "https://bluebook.pcu.edu.ph" },
      { icon: "🎥", title: "Video Lectures", text: "Watch recorded lectures and tutorial sessions at your own pace. Great for revision and catching up on missed classes." },
      { icon: "📱", title: "Mobile Access", text: "All learning platforms are mobile-friendly. Study from your phone or tablet, anywhere you have internet access." },
    ],
    cta: { eyebrow: "Start learning", heading: "Access your coursework from anywhere.", buttons: [["Programs", "/programs"], ["Contact support", "/contact"]] },
  },
  facilities: {
    facilities: [
      { icon: "🏫", title: "Modern Classrooms", text: "Air-conditioned lecture rooms equipped with projectors, whiteboards and comfortable seating for focused learning." },
      { icon: "🖥️", title: "Computer Laboratory", text: "A dedicated computer lab with internet access for IT coursework, research and digital literacy skills." },
      { icon: "📖", title: "Library & Study Areas", text: "A growing collection of textbooks, reference materials and quiet study spaces for individual and group work." },
      { icon: "🏢", title: "Conference Centre", text: "A multi-purpose conference facility used for lectures, seminars, workshops and community events." },
      { icon: "🅿️", title: "Parking & Transport Access", text: "On-campus parking and convenient access to public transport routes serving the Waigani area." },
      { icon: "🌿", title: "Campus Grounds", text: "Green spaces and outdoor areas where students gather, study and build friendships in a safe environment." },
    ],
    cta: { eyebrow: "Visit us", heading: "See the campus for yourself.", buttons: [["Contact us", "/contact"], ["Gallery", "/gallery"]] },
  },
  alumni: {
    cta: { eyebrow: "Stay connected", heading: "Once WCC, always WCC.", buttons: [["Contact us", "/contact"], ["News & events", "/news"]] },
  },
};

export default function DynamicPage({ slug, fallback }) {
  const [page, setPage] = useState(fallback);
  const [staff, setStaff] = useState([]);
  const revealRef = useScrollReveal({ contentKey: slug });

  useEffect(() => {
    api("/pages").then(pages => {
      const match = pages.find(item => item.slug === slug);
      if (match) setPage(match);
    }).catch(() => {});
    if (slug === "overview" || slug === "alumni") {
      api("/staff").then(data => setStaff(data.slice(0, 4))).catch(() => {});
    }
  }, [slug]);

  const paragraphs = (page.body || page.description || "").split(/\n+/).filter(Boolean);
  const extra = slugExtras[slug] || {};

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

    {/* ── Values grid (overview page) ── */}
    {extra.values && <section className="section">
      <div className="why-grid">
        {extra.values.map((card, index) => <article key={card.title} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="why-icon">{card.icon}</span>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Vision/Mission/Motto cards ── */}
    {extra.cards && <section className="section">
      <div className="vm-cards">
        {extra.cards.map((card, index) => <article key={card.label} className="vm-card reveal card-lift" style={{ transitionDelay: `${index * 0.12}s` }}>
          <span className="vm-label">{card.label}</span>
          <p>{card.text}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Strategic goals ── */}
    {extra.goals && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Strategic Goals</p><h2>What we are working toward</h2></div>
      <div className="goals-grid">
        {extra.goals.map((goal, index) => <div key={index} className="goal-item reveal" style={{ transitionDelay: `${index * 0.08}s` }}>
          <span className="goal-num">0{index + 1}</span>
          <p>{goal}</p>
        </div>)}
      </div>
    </section>}

    {/* ── Timeline (history page) ── */}
    {extra.timeline && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 40 }}><div className="section-line" /><p className="eyebrow">Our Journey</p><h2>Milestones in the WCC story</h2></div>
      <div className="timeline">
        {extra.timeline.map((item, index) => <div key={item.year} className={`timeline-item reveal${index % 2 === 0 ? "-left" : "-right"}`} style={{ transitionDelay: `${index * 0.1}s` }}>
          <div className="timeline-marker"><span>{item.year}</span></div>
          <div className="timeline-content card-lift">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </div>)}
      </div>
    </section>}

    {/* ── Admissions steps ── */}
    {extra.steps && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">How to Apply</p><h2>Your admissions journey</h2></div>
      <div className="steps-grid">
        {extra.steps.map((step, index) => <article key={step.num} className="step-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="step-num">{step.num}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Requirements list ── */}
    {extra.requirements && <section className="section">
      <div className="split">
        <div className="reveal-left"><div className="section-line" /><p className="eyebrow">What You Need</p><h2>Application requirements</h2></div>
        <div className="reveal-right">
          <ul className="check-list">
            {extra.requirements.map((req, index) => <li key={index}>{req}</li>)}
          </ul>
        </div>
      </div>
    </section>}

    {/* ── Key dates ── */}
    {extra.dates && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Key Dates</p><h2>2027 admissions calendar</h2></div>
      <div className="dates-grid">
        {extra.dates.map(([label, date], index) => <div key={label} className="date-item reveal card-lift" style={{ transitionDelay: `${index * 0.08}s` }}>
          <strong>{date}</strong><span>{label}</span>
        </div>)}
      </div>
    </section>}

    {/* ── E-Learning features ── */}
    {extra.features && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Digital Learning</p><h2>Your online learning tools</h2></div>
      <div className="why-grid">
        {extra.features.map((f, index) => <article key={f.title} className="why-card reveal card-lift card-shine" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="why-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          {f.link && <a className="anim-underline" href={f.link} target="_blank" rel="noreferrer" style={{ marginTop: 10, display: "inline-block", color: "var(--red)", fontWeight: 700, fontSize: 13 }}>Access portal {"↗"}</a>}
        </article>)}
      </div>
    </section>}

    {/* ── Facilities grid ── */}
    {extra.facilities && <section className="section">
      <div className="reveal-left" style={{ marginBottom: 30 }}><div className="section-line" /><p className="eyebrow">Our Campus</p><h2>Spaces designed for learning</h2></div>
      <div className="why-grid">
        {extra.facilities.map((f, index) => <article key={f.title} className="why-card reveal card-lift" style={{ transitionDelay: `${index * 0.1}s` }}>
          <span className="why-icon">{f.icon}</span>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </article>)}
      </div>
    </section>}

    {/* ── Staff preview ── */}
    {staff.length > 0 && <section className="section">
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
      <div className="section-cta-row reveal"><Link className="button ghost" to="/leadership">View full leadership team →</Link></div>
    </section>}

    {/* ── CTA ── */}
    {extra.cta && <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <div className="deco-ring float-anim" style={{ width: 180, height: 180, top: -30, right: -30, borderColor: "var(--yellow)" }} aria-hidden="true" />
      <p className="eyebrow">{extra.cta.eyebrow}</p>
      <h2>{extra.cta.heading}</h2>
      <div className="actions">
        {extra.cta.buttons.map(([text, url]) => <Link key={url} className={url === extra.cta.buttons[0][1] ? "button cream glow-pulse" : "button outline-light"} to={url}>{text}</Link>)}
      </div>
    </section>}

    {/* ── Default CTA if slug has no extra ── */}
    {!extra.cta && <section className="cta reveal-scale bg-gradient-anim" style={{ position: "relative", overflow: "hidden" }}>
      <p className="eyebrow">Learn more</p>
      <h2>Explore what WCC has to offer.</h2>
      <div className="actions">
        <Link className="button cream glow-pulse" to="/programs">View programs</Link>
        <Link className="button outline-light" to="/contact">Get in touch</Link>
      </div>
    </section>}
  </div>;
}
