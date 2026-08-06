import { useEffect, useState } from "react";

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update);
    window.addEventListener("wcc:navigate", update);
    return () => { window.removeEventListener("popstate", update); window.removeEventListener("wcc:navigate", update); };
  }, []);
  return path.replace(/\/$/, "") || "/";
}

export function navigate(to, replace = false) {
  window.history[replace ? "replaceState" : "pushState"]({}, "", to);
  window.dispatchEvent(new Event("wcc:navigate"));
}

export const useNavigate = () => (to, options = {}) => navigate(to, options.replace);

export function Link({ to, children, className = "", onClick, ...props }) {
  return <a href={to} className={className} onClick={event => {
    onClick?.(event);
    if (!event.defaultPrevented && !event.ctrlKey && !event.metaKey) { event.preventDefault(); navigate(to); }
  }} {...props}>{children}</a>;
}

export function NavLink({ to, children, className = "", end = false }) {
  const path = usePath();
  const active = end ? path === to : path === to || path.startsWith(`${to}/`);
  return <Link to={to} className={`${className} ${active ? "active" : ""}`.trim()}>{children}</Link>;
}
