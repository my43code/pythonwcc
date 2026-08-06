import AdminLayout from "./layouts/AdminLayout";
import SiteLayout from "./layouts/SiteLayout";
import DashboardPage from "./admin/DashboardPage";
import ResourcePage from "./admin/ResourcePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NewsPage from "./pages/NewsPage";
import ProgramsPage from "./pages/ProgramsPage";
import { navigate, usePath } from "./services/router";

export default function App() {
  const path = usePath();
  if (path === "/admin/login") return <LoginPage />;
  if (path === "/admin" || path.startsWith("/admin/")) {
    const resource = path.split("/")[2];
    return <AdminLayout path={path}>{resource ? <ResourcePage resource={resource} /> : <DashboardPage />}</AdminLayout>;
  }
  const pages = {
    "/": <HomePage />, "/programs": <ProgramsPage />, "/news": <NewsPage />,
    "/about": <div className="page"><p className="eyebrow">Our story</p><h1>Faith, learning and service</h1><p className="lead narrow">Waigani Christian College equips students to thrive spiritually, academically and professionally.</p></div>,
    "/contact": <div className="page"><p className="eyebrow">Contact</p><h1>Start your WCC journey</h1><p className="lead">Port Moresby, Papua New Guinea · +675 342 4899 / 342 4905 · info@wcc.ac.pg</p></div>,
  };
  if (!pages[path]) { navigate("/", true); return null; }
  return <SiteLayout>{pages[path]}</SiteLayout>;
}
