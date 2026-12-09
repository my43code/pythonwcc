import { useEffect, useState } from "react";
import { api, apiUrl } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

export default function ProgramsPage() {
  const [programs, setPrograms] = useState(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const matches = programs?.filter(program =>
    [program.title, program.award, program.summary].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const revealRef = useScrollReveal({ contentKey: matches?.map(program => program.id).join(",") });

  useEffect(() => { api("/programs").then(setPrograms).catch(() => setFailed(true)); }, []);

  return <div className="page" ref={revealRef}>
    <div className="section-line reveal" />
    <p className="eyebrow reveal-left">Academic programs</p>
    <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>Find the path that fits your calling.</h1>
    <p className="lead narrow reveal-left" style={{ transitionDelay: "0.2s" }}>Every program combines classroom learning, practical experience and service to community.</p>
    {programs?.length > 0 && <label className="reveal" style={{ transitionDelay: "0.3s" }}>Search programs
      <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Program name or qualification" />
    </label>}
    <div className="catalog">
      {failed && <p role="alert">Programs are temporarily unavailable. Please try again later.</p>}
      {!failed && !programs && <p role="status">Loading programs…</p>}
      {programs?.length === 0 && <p>No programs are published yet.</p>}
      {programs?.length > 0 && matches.length === 0 && <p role="status">No programs match your search.</p>}
      {matches?.map((program, index) => <article key={program.id} className={`reveal card-lift card-shine ${index % 2 === 0 ? "" : ""}`} style={{ transitionDelay: `${index * 0.1}s` }}>
        <span>{program.award}</span>
        <h2>{program.title}</h2>
        <p>{program.summary}</p>
        <p><strong>Duration:</strong> {program.duration}</p>
        {program.fees && <p><strong>Fees:</strong> {program.fees}</p>}
        {program.description && <p>{program.description}</p>}
        {program.entry_requirements?.length > 0 && <><h3>Entry requirements</h3><ul>
          {program.entry_requirements.map((requirement, position) => <li key={position}>{requirement}</li>)}
        </ul></>}
        {program.requirements_file && <a className="anim-underline" href={apiUrl(`/programs/${program.id}/requirements`)}>Download entry requirements (PDF)</a>}
      </article>)}
    </div>
  </div>;
}
