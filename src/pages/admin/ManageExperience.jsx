import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import { profileAPI } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';

const ManageExperience = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    period: '',
    description: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.get();
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const experiences = profile.experiences || [];
    
    if (editingIndex !== null) {
      experiences[editingIndex] = formData;
    } else {
      experiences.push(formData);
    }

    try {
      const response = await profileAPI.update({ experiences });
      setProfile(response.data);
      setToast({ message: 'Experience saved successfully!', type: 'success' });
      resetForm();
    } catch (error) {
      setToast({ message: 'Failed to save experience', type: 'error' });
    }
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(profile.experiences[index]);
    setShowForm(true);
  };

  const handleDelete = async (index) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      const experiences = profile.experiences.filter((_, i) => i !== index);
      
      try {
        const response = await profileAPI.update({ experiences });
        setProfile(response.data);
        setToast({ message: 'Experience deleted successfully!', type: 'success' });
      } catch (error) {
        setToast({ message: 'Failed to delete experience', type: 'error' });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      period: '',
      description: '',
    });
    setEditingIndex(null);
    setShowForm(false);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container-custom max-w-6xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4"
            >
              <FiArrowLeft /> Back to Dashboard
            </Link>
            <h1 className="text-4xl font-bold">Manage Experience</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus /> {showForm ? 'Cancel' : 'Add Experience'}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card p-6 mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingIndex !== null ? 'Edit Experience' : 'Add New Experience'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="e.g., Software Engineer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="e.g., Inevitable Infotech"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Period *</label>
                <input
                  type="text"
                  name="period"
                  value={formData.period}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Sep 2023 – Oct 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Describe your role and achievements..."
                />
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  {editingIndex !== null ? 'Update' : 'Add'} Experience
                </button>
                {editingIndex !== null && (
                  <button type="button" onClick={resetForm} className="btn-secondary">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Experience List */}
        <div className="space-y-4">
          {!profile.experiences || profile.experiences.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                No experience added yet. Add your first experience!
              </p>
            </div>
          ) : (
            profile.experiences.map((exp, index) => (
              <div key={index} className="card p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {exp.period}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(index)}
                      className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default ManageExperience;


