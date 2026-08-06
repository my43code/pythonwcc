import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function DynamicPage({ slug, fallback }) {
  const [page, setPage] = useState(fallback);
  useEffect(() => {
    api("/pages").then(pages => {
      const match = pages.find(item => item.slug === slug);
      if (match) setPage(match);
    }).catch(() => {});
  }, [slug]);
  const paragraphs = (page.body || page.description || "").split(/\n+/).filter(Boolean);
  return <div className="page dynamic-page"><div className="dynamic-page-copy"><p className="eyebrow">{page.eyebrow}</p><h1>{page.summary || page.title}</h1>{paragraphs.map(paragraph => <p className="lead narrow" key={paragraph}>{paragraph}</p>)}</div>{page.image_url && <img className="dynamic-page-image" src={page.image_url} alt={page.title} />}</div>;
}
