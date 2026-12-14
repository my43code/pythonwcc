import AdminLayout from "./layouts/AdminLayout";
import SiteLayout from "./layouts/SiteLayout";
import DashboardPage from "./admin/DashboardPage";
import ContactInboxPage from "./admin/ContactInboxPage";
import ResourcePage from "./admin/ResourcePage";
import ApplicationPage from "./pages/ApplicationPage";
import ContactPage from "./pages/ContactPage";
import DynamicPage from "./pages/DynamicPage";
import FeesPage from "./pages/FeesPage";
import GalleryPage from "./pages/GalleryPage";
import HomePage from "./pages/HomePage";
import LeadershipPage from "./pages/LeadershipPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import LoginPage from "./pages/LoginPage";
import NewsPage from "./pages/NewsPage";
import AuthCallbackPage from "./pages/AuthCallbackPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ProgramsPage from "./pages/ProgramsPage";
import SiteMapPage from "./pages/SiteMapPage";
import { navigate, usePath } from "./services/router";

export default function App() {
  const path = usePath();
  if (path === "/admin/login") return <LoginPage />;
  if (path === "/admin/forgot-password") return <ForgotPasswordPage />;
  if (path === "/admin/reset-password") return <ResetPasswordPage />;
  if (path === "/auth/callback") return <AuthCallbackPage />;
  if (path === "/admin" || path.startsWith("/admin/")) {
    const resource = path.split("/")[2];
    return <AdminLayout path={path}>{resource === "inquiries" ? <ContactInboxPage /> : resource ? <ResourcePage resource={resource} /> : <DashboardPage />}</AdminLayout>;
  }
  const pages = {
    "/": <HomePage />, "/programs": <ProgramsPage />, "/news": <NewsPage />,
    "/about": <DynamicPage slug="overview" fallback={{ eyebrow: "About WCC", summary: "Faith, learning and service.", body: "Waigani Christian College provides Christ-centred tertiary education that equips students to thrive spiritually, academically and professionally." }} />,
    "/vision-mission": <DynamicPage slug="vision-mission" fallback={{ eyebrow: "Vision & Mission", summary: "Transformative education with a clear purpose.", body: "We aim to develop Christ-centred transformational leaders who value unity in diversity and pursue academic excellence." }} />,
    "/history": <DynamicPage slug="history" fallback={{ eyebrow: "Our History", summary: "From humble beginnings to a growing tertiary institution.", body: "WCC began with a commitment to give young people another opportunity through disciplined, faith-based education." }} />,
    "/director": <DynamicPage slug="director-message" fallback={{ eyebrow: "Director's Message", summary: "Education can transform families, communities and the nation.", body: "Our leadership remains committed to creating accessible pathways for every student." }} />,
    "/leadership": <LeadershipPage />,
    "/gallery": <GalleryPage />,
    "/admissions": <DynamicPage slug="admissions" fallback={{ eyebrow: "Admissions", summary: "Applications are open for the 2026 academic year.", body: "Past and present Grade 12 students can apply for WCC diploma and bachelor pathways offered through the PCU partnership." }} />,
    "/e-learning": <DynamicPage slug="e-learning" fallback={{ eyebrow: "E-Learning", summary: "Access learning wherever your studies take you.", body: "Connect with digital learning resources and internationally supported course delivery." }} />,
    "/facilities": <DynamicPage slug="facilities" fallback={{ eyebrow: "Campus Life", summary: "Spaces designed for learning, connection and growth.", body: "WCC provides classrooms, conference facilities and practical learning environments in Port Moresby." }} />,
    "/alumni": <DynamicPage slug="alumni" fallback={{ eyebrow: "Alumni", summary: "Your connection to WCC continues after graduation.", body: "Our alumni community celebrates graduates and encourages service across Papua New Guinea." }} />,
    "/fees": <FeesPage />,
    "/apply": <ApplicationPage />,
    "/contact": <ContactPage />,
    "/sitemap": <SiteMapPage />,
  };
  if (!pages[path]) { navigate("/", true); return null; }
  return <SiteLayout>{pages[path]}</SiteLayout>;
}
