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
      <p className="eyebrow reveal">{page.eyebrow}</p>
      <h1 className="reveal">{page.summary || page.title}</h1>
      {paragraphs.map((paragraph, index) => <p className="lead narrow reveal" key={paragraph} style={{ transitionDelay: `${index * 0.1}s` }}>{paragraph}</p>)}
    </div>
    {page.image_url && <img className="dynamic-page-image reveal" src={page.image_url} alt={page.title} />}
  </div>;
}
