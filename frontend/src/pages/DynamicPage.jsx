import { useEffect, useState } from "react";
import { api } from "../services/api";
import useScrollReveal from "../hooks/useScrollReveal";

export default function DynamicPage({ slug, fallback }) {
  const [page, setPage] = useState(fallback);
  const revealRef = useScrollReveal();

  useEffect(() => {
    api("/pages").then(pages => {
      const match = pages.find(item => item.slug === slug);
      if (match) setPage(match);
    }).catch(() => {});
  }, [slug]);

  const paragraphs = (page.body || page.description || "").split(/\n+/).filter(Boolean);

  return <div className="page dynamic-page" ref={revealRef}>
    <div className="dynamic-page-copy">
      <div className="section-line reveal" />
      <p className="eyebrow reveal-left">{page.eyebrow}</p>
      <h1 className="reveal-left" style={{ transitionDelay: "0.1s" }}>{page.summary || page.title}</h1>
      {paragraphs.map((paragraph, index) => <p className="lead narrow reveal-left" key={paragraph} style={{ transitionDelay: `${(index + 2) * 0.1}s` }}>{paragraph}</p>)}
    </div>
    {page.image_url && <img className="dynamic-page-image img-clip-reveal" src={page.image_url} alt={page.title} />}
  </div>;
}
