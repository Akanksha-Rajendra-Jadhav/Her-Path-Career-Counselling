import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from './context/Auth.jsx';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import { Login, Register } from './pages/AuthPages.jsx';
import Assessment from './pages/Assessment.jsx';
import Results from './pages/Results.jsx';
import Counsellors from './pages/Counsellors.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import Resources from './pages/Resources.jsx';
import Careers from './pages/Careers.jsx';
import Courses from './pages/Courses.jsx';
import Business from './pages/Business.jsx';
import Stories from './pages/Stories.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import HomeSkills from './pages/HomeSkills.jsx';
import Admin from './pages/Admin.jsx';

function Guard({ role, children }) {
  const { user, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <div className="page"><p className="muted">Loading…</p></div>;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (role && user.role !== role) return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} replace />;
  return children;
}

function DashboardRoute() {
  const { user } = useAuth();
  return user.role === 'ADMIN' ? <Navigate to="/admin" replace /> : <Dashboard />;
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Layout>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/learn-at-home" element={<HomeSkills />} />
        <Route path="/business" element={<Business />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/events" element={<Events />} />
        <Route path="/assessment" element={<Guard role="USER"><Assessment /></Guard>} />
        <Route path="/results" element={<Guard role="USER"><Results /></Guard>} />
        <Route path="/counsellors" element={<Guard role="USER"><Counsellors /></Guard>} />
        <Route path="/admin" element={<Guard role="ADMIN"><Admin /></Guard>} />
        <Route path="/dashboard" element={<Guard><DashboardRoute /></Guard>} />
        <Route path="*" element={<div className="page"><h1>Page not found</h1><p className="muted">That page does not exist.</p></div>} />
      </Routes>
    </Layout>
  );
}
