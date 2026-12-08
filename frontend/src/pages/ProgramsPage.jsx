import { useEffect, useState } from "react";
import { api } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

const fallback = [
  { id: 1, award: "Diploma", title: "Early Childhood Education", duration: "2 years", summary: "Literacy foundations, inclusive education, safeguarding and play-based pedagogy." },
  ...["Accounting & Finance", "Business Administration", "Micro-Finance", "Church Management", "Social Work", "Estate Management", "Hospitality Management", "Tourism"].map((title, index) => ({ id: index + 2, award: "Bachelor", title, duration: "4 years", summary: "Practical learning, professional preparation and community engagement." })),
];

export default function ProgramsPage() {
  const [programs, setPrograms] = useState(fallback);
  const revealRef = useScrollReveal();

  useEffect(() => { api("/programs").then(setPrograms).catch(() => {}); }, []);

  return <div className="page" ref={revealRef}>
    <p className="eyebrow reveal">Academic programs</p>
    <h1 className="reveal">Find the path that fits your calling.</h1>
    <p className="lead narrow reveal">Every program combines classroom learning, practical experience and service to community.</p>
    <div className="catalog">
      {programs.map((program, index) => <article key={program.id} className="reveal" style={{ transitionDelay: `${index * 0.08}s` }}>
        <span>{program.award}</span>
        <h2>{program.title}</h2>
        <p>{program.summary}</p>
        <strong>{program.duration}</strong>
      </article>)}
    </div>
  </div>;
}
