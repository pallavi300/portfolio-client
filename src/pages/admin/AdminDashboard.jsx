import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFolder, FiFileText, FiAward, FiMessageSquare, FiMail } from 'react-icons/fi';
import AuthContext from '../../context/AuthContext';
import { projectsAPI, blogAPI, skillsAPI, testimonialsAPI, contactAPI } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    projects: 0,
    blogs: 0,
    skills: 0,
    testimonials: 0,
    contacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [projects, blogs, skills, testimonials, contacts] = await Promise.all([
        projectsAPI.getAll(),
        blogAPI.getAll(),
        skillsAPI.getAll(),
        testimonialsAPI.getAll(),
        contactAPI.getAll(),
      ]);

      setStats({
        projects: projects.data.length,
        blogs: blogs.data.length,
        skills: skills.data.length,
        testimonials: testimonials.data.length,
        contacts: contacts.data.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    {
      title: 'Projects',
      count: stats.projects,
      icon: FiFolder,
      link: '/admin/projects',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Blog Posts',
      count: stats.blogs,
      icon: FiFileText,
      link: '/admin/blog',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Skills',
      count: stats.skills,
      icon: FiAward,
      link: '/admin/skills',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Testimonials',
      count: stats.testimonials,
      icon: FiMessageSquare,
      link: '/admin/testimonials',
      color: 'from-orange-500 to-orange-600',
    },
    {
      title: 'Contacts',
      count: stats.contacts,
      icon: FiMail,
      link: '/admin/contacts',
      color: 'from-red-500 to-red-600',
    },
  ];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-3 sm:py-4 md:py-6">
      <div className="container-custom px-4 sm:px-6">
        {/* Header */}
        <div className="mb-3 sm:mb-4 md:mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">Admin Dashboard</h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
            Welcome back, {user?.name}!
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-3 sm:mb-4 md:mb-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={item.link} className="block group">
                <div className="card p-3 sm:p-4 md:p-5 hover:shadow-xl transition-all h-full">
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <div className={`p-2 sm:p-2.5 md:p-3 rounded-lg bg-gradient-to-br ${item.color} text-white`}>
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                      {item.count}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-0.5 sm:mt-1">
                    Manage {item.title.toLowerCase()}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="card p-3 sm:p-4 md:p-6"
        >
          <h2 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 md:mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
            <Link to="/admin/profile" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Profile
            </Link>
            <Link to="/admin/experience" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Experience
            </Link>
            <Link to="/admin/education" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Education
            </Link>
            <Link to="/admin/projects" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Projects
            </Link>
            <Link to="/admin/blog" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Blog
            </Link>
            <Link to="/admin/skills" className="btn-primary text-center text-xs sm:text-sm md:text-base py-2 sm:py-2.5 md:py-3">
              Skills
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;

