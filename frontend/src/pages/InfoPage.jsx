import { Link } from "../services/router";

export default function InfoPage({ eyebrow, title, description, points = [], action }) {
  return <div className="page informational-page"><div className="info-hero"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead narrow">{description}</p>{action && <Link className="button" to={action.path}>{action.label}</Link>}</div>{points.length > 0 && <div className="info-grid">{points.map((point, index) => <article key={point}><span>0{index + 1}</span><p>{point}</p></article>)}</div>}</div>;
}
