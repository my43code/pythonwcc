import AdminLayout from "./layouts/AdminLayout";
import SiteLayout from "./layouts/SiteLayout";
import DashboardPage from "./admin/DashboardPage";
import ResourcePage from "./admin/ResourcePage";
import HomePage from "./pages/HomePage";
import InfoPage from "./pages/InfoPage";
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
    "/about": <InfoPage eyebrow="About WCC" title="Faith, learning and service." description="Waigani Christian College provides Christ-centred tertiary education that equips students to thrive spiritually, academically and professionally." points={["A welcoming learning community", "Education grounded in Christian character", "Pathways designed for Papua New Guinea"]} />,
    "/vision-mission": <InfoPage eyebrow="Vision & Mission" title="Transformative education with a clear purpose." description="We aim to develop Christ-centred transformational leaders who value unity in diversity and pursue academic excellence." points={["Faith-first formation", "Globally relevant learning", "Ethical leadership and lifelong service"]} />,
    "/history": <InfoPage eyebrow="Our History" title="From humble beginnings to a growing tertiary institution." description="WCC began with a commitment to give young people another opportunity through disciplined, faith-based education." points={["Founded through community vision", "More than three decades of service", "Expanding tertiary opportunities in PNG"]} />,
    "/director": <InfoPage eyebrow="Director's Message" title="Education can transform families, communities and the nation." description="Our leadership remains committed to creating accessible pathways and helping students discover the future God has prepared for them." />,
    "/leadership": <InfoPage eyebrow="Leadership Team" title="People who lead with courage, compassion and accountability." description="Meet the academic and administrative leaders responsible for guiding the WCC learning community." action={{ label: "Contact WCC", path: "/contact" }} />,
    "/gallery": <InfoPage eyebrow="Images & Videos" title="Experience life around the WCC campus." description="Explore classrooms, student activities, institutional milestones and community events captured by our communications team." action={{ label: "View news and events", path: "/news" }} />,
    "/admissions": <InfoPage eyebrow="Admissions" title="Applications are open for the 2026 academic year." description="Past and present Grade 12 students can apply for WCC diploma and bachelor pathways offered through the PCU partnership." points={["Review the eligibility checklist", "Prepare your supporting documents", "Submit by email or at the WCC tertiary wing"]} action={{ label: "Contact admissions", path: "/contact" }} />,
    "/e-learning": <InfoPage eyebrow="E-Learning" title="Access learning wherever your studies take you." description="WCC students can connect with digital learning resources and internationally supported course delivery." points={["Online learning resources", "Flexible access to course materials", "Academic support and student guidance"]} />,
    "/facilities": <InfoPage eyebrow="Campus Life" title="Spaces designed for learning, connection and growth." description="WCC provides classrooms, conference facilities and practical learning environments in Port Moresby." points={["Modern learning spaces", "Conference and collaboration rooms", "A safe, welcoming campus community"]} />,
    "/alumni": <InfoPage eyebrow="Alumni" title="Your connection to WCC continues after graduation." description="Our alumni community celebrates graduates, strengthens professional relationships and encourages service across Papua New Guinea." action={{ label: "Stay connected", path: "/contact" }} />,
    "/contact": <InfoPage eyebrow="Contact Us" title="Start your WCC journey." description="Port Moresby, Papua New Guinea · +675 342 4899 / 342 4905 · info@wcc.ac.pg" action={{ label: "Explore programs", path: "/programs" }} />,
  };
  if (!pages[path]) { navigate("/", true); return null; }
  return <SiteLayout>{pages[path]}</SiteLayout>;
}
