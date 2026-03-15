import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { profileAPI } from '../utils/api';

const Home = () => {
  const [profileData, setProfileData] = useState({
    title: 'Software Engineer',
    tagline: 'Building responsive web applications with React.js and modern technologies',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.get();
      setProfileData({
        title: response.data.title || 'Software Engineer',
        tagline: response.data.tagline || 'Building responsive web applications with React.js and modern technologies',
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 -top-10 -left-10 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute w-96 h-96 -bottom-10 -right-10 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Hi, I'm <span className="text-gradient">Pallavi Sahu</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
                {profileData.title}
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                {profileData.tagline}
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Link to="/projects" className="btn-primary flex items-center gap-2">
                  View My Work <FiArrowRight />
                </Link>
                <Link to="/contact" className="btn-outline">
                  Get In Touch
                </Link>
              </div>

              <div className="flex justify-center gap-6">
                <a
                  href="https://github.com/pallavi300"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-primary-600 hover:text-white transition-all"
                >
                  <FiGithub className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/pallavi-sahu03/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-primary-600 hover:text-white transition-all"
                >
                  <FiLinkedin className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-400 dark:border-gray-600 flex justify-center">
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Check out some of my recent work
            </p>
          </div>
          <div className="text-center">
            <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
              View All Projects <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
            Get In Touch <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
