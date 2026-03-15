import { useState, useEffect } from 'react';
import { FiDownload } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { profileAPI } from '../utils/api';
import ImageModal from '../components/ImageModal';

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';

const About = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [resumeUrl, setResumeUrl] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    title: 'Software Engineer',
    bio: '',
    experiences: [],
    education: [],
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.get();
      if (response.data.profileImage) {
        setProfileImage(`${API_BASE_URL}${response.data.profileImage}`);
      }
      if (response.data.resumeUrl) {
        setResumeUrl(`${API_BASE_URL}${response.data.resumeUrl}`);
      }
      setProfileData({
        title: response.data.title || 'Software Engineer',
        bio: response.data.bio || '',
        experiences: response.data.experiences || [],
        education: response.data.education || [],
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };
  // Use default data if no data from API
  const experiences = profileData.experiences.length > 0 ? profileData.experiences : [
    {
      title: 'Software Engineer',
      company: 'Inevitable Infotech',
      period: 'Sep 2023 – Oct 2024',
      description: 'Developed responsive web applications using React.js and Material-UI, enhancing UI performance and user engagement. Optimized state management and integrated RESTful APIs for seamless backend communication.',
    },
    {
      title: 'Web Development Intern',
      company: 'Fays Technology',
      period: 'April 2022 – Oct 2022',
      description: 'Created responsive e-commerce pages and developed backend APIs using PHP and MySQL. Implemented cart and checkout functionalities for efficient user experience.',
    },
  ];

  const education = profileData.education.length > 0 ? profileData.education : [
    {
      degree: 'M.Tech in Computer Science & Engineering',
      institution: 'Dr. A.P.J. Abdul Kalam Technical University',
      year: '2025',
    },
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Dr. A.P.J. Abdul Kalam Technical University',
      year: '2020 - 2023',
    },
    {
      degree: 'Diploma in Computer Science & Engineering',
      institution: 'Prasad Polytechnic, Lucknow',
      year: '2017 - 2020',
    },
  ];

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="section-title">About Me</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate developer with a love for creating elegant solutions to complex problems
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Image/Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-primary-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-lg p-8 h-full flex items-center justify-center">
              <div className="text-center">
                <div 
                  className="w-48 h-48 mx-auto mb-6 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden flex items-center justify-center cursor-pointer group relative"
                  onClick={() => profileImage && setIsModalOpen(true)}
                >
                  {profileImage ? (
                    <>
                      <img
                        src={profileImage}
                        alt="Pallavi Sahu"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                          Click to view
                        </span>
                      </div>
                    </>
                  ) : (
                    <span className="text-6xl">👤</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2">Pallavi Sahu</h3>
                <p className="text-gray-600 dark:text-gray-400">{profileData.title}</p>
              </div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-bold mb-4">Hello!</h2>
            {profileData.bio ? (
              <div className="space-y-4">
                {profileData.bio.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} className="text-gray-600 dark:text-gray-400">
                      {paragraph}
                    </p>
                  )
                ))}
              </div>
            ) : (
              <>
                <p className="text-gray-600 dark:text-gray-400">
                  I'm a proficient Software Engineer with 1+ years of experience in building responsive web 
                  applications using React.js, JavaScript, and Material-UI. I'm passionate about creating 
                  scalable and user-friendly solutions.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  I specialize in state management, API integration, and optimizing UI for better performance. 
                  My expertise includes React.js, Node.js, Express.js, MongoDB, and modern frontend frameworks 
                  like Tailwind CSS and Material-UI.
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Based in Bengaluru, India, I'm always eager to learn new technologies and work on 
                  challenging projects that make a real impact.
                </p>
              </>
            )}
            {resumeUrl ? (
              <a 
                href={resumeUrl} 
                download="Pallavi_Sahu_Resume.pdf" 
                className="btn-primary inline-flex items-center gap-2"
              >
                <FiDownload /> Download Resume
              </a>
            ) : (
              <button 
                disabled 
                className="btn-primary inline-flex items-center gap-2 opacity-50 cursor-not-allowed"
              >
                <FiDownload /> Resume Not Available
              </button>
            )}
          </motion.div>
        </div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Experience</h2>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="card p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{exp.period}</span>
                </div>
                <p className="text-primary-600 dark:text-primary-400 mb-2">{exp.company}</p>
                <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Education</h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-xl font-semibold mb-2">{edu.degree}</h3>
                <p className="text-primary-600 dark:text-primary-400 mb-1">{edu.institution}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Image Modal */}
        <ImageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageUrl={profileImage}
          altText="Pallavi Sahu - Software Engineer"
        />
      </div>
    </div>
  );
};

export default About;
