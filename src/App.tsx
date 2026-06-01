import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Home from '@/pages/Home';

// Lazy load pages
const About = lazy(() => import('@/pages/About'));
const Projects = lazy(() => import('@/pages/Projects'));
const AgroVillage = lazy(() => import('@/pages/AgroVillage'));
const Tourism = lazy(() => import('@/pages/Tourism'));
const Impact = lazy(() => import('@/pages/Impact'));
const Blog = lazy(() => import('@/pages/Blog'));
const Contact = lazy(() => import('@/pages/Contact'));
const ProjectDetails = lazy(() => import('@/pages/ProjectDetails'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));

// Dashboard Components
const DashboardLayout = lazy(() => import('@/layouts/DashboardLayout'));
const DashboardOverview = lazy(() => import('@/pages/dashboard/Overview'));
const Portfolio = lazy(() => import('@/pages/dashboard/Portfolio'));
const Transactions = lazy(() => import('@/pages/dashboard/Transactions'));
const Settings = lazy(() => import('@/pages/dashboard/Settings'));

function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="h-screen w-full flex items-center justify-center bg-forest-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-forest-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-forest-600 font-bold animate-pulse uppercase tracking-[0.3em] text-xs">Growing Abundance...</p>
          </div>
        </div>
      }>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetails />} />
            <Route path="agro-village" element={<AgroVillage />} />
            <Route path="tourism" element={<Tourism />} />
            <Route path="impact" element={<Impact />} />
            <Route path="blog" element={<Blog />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="transactions" element={<Transactions />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
