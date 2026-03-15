import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Skills from './pages/Skills';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import ForgotPassword from './pages/admin/ForgotPassword';
import ResetPassword from './pages/admin/ResetPassword';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProjects from './pages/admin/ManageProjects';
import ManageBlog from './pages/admin/ManageBlog';
import ManageSkills from './pages/admin/ManageSkills';
import ManageTestimonials from './pages/admin/ManageTestimonials';
import ViewContacts from './pages/admin/ViewContacts';
import ProfileSettings from './pages/admin/ProfileSettings';
import ManageExperience from './pages/admin/ManageExperience';
import ManageEducation from './pages/admin/ManageEducation';
import PrivateRoute from './components/PrivateRoute';

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin/reset-password" element={<ResetPassword />} />
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/projects" element={<PrivateRoute><ManageProjects /></PrivateRoute>} />
          <Route path="/admin/blog" element={<PrivateRoute><ManageBlog /></PrivateRoute>} />
          <Route path="/admin/skills" element={<PrivateRoute><ManageSkills /></PrivateRoute>} />
          <Route path="/admin/testimonials" element={<PrivateRoute><ManageTestimonials /></PrivateRoute>} />
          <Route path="/admin/contacts" element={<PrivateRoute><ViewContacts /></PrivateRoute>} />
          <Route path="/admin/profile" element={<PrivateRoute><ProfileSettings /></PrivateRoute>} />
          <Route path="/admin/experience" element={<PrivateRoute><ManageExperience /></PrivateRoute>} />
          <Route path="/admin/education" element={<PrivateRoute><ManageEducation /></PrivateRoute>} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
