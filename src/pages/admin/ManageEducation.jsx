import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import { profileAPI } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';

const ManageEducation = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    year: '',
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
    
    const education = profile.education || [];
    
    if (editingIndex !== null) {
      education[editingIndex] = formData;
    } else {
      education.push(formData);
    }

    try {
      const response = await profileAPI.update({ education });
      setProfile(response.data);
      setToast({ message: 'Education saved successfully!', type: 'success' });
      resetForm();
    } catch (error) {
      setToast({ message: 'Failed to save education', type: 'error' });
    }
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(profile.education[index]);
    setShowForm(true);
  };

  const handleDelete = async (index) => {
    if (window.confirm('Are you sure you want to delete this education?')) {
      const education = profile.education.filter((_, i) => i !== index);
      
      try {
        const response = await profileAPI.update({ education });
        setProfile(response.data);
        setToast({ message: 'Education deleted successfully!', type: 'success' });
      } catch (error) {
        setToast({ message: 'Failed to delete education', type: 'error' });
      }
    }
  };

  const resetForm = () => {
    setFormData({
      degree: '',
      institution: '',
      year: '',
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
            <h1 className="text-4xl font-bold">Manage Education</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus /> {showForm ? 'Cancel' : 'Add Education'}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card p-6 mb-8">
            <h2 className="text-2xl font-bold mb-6">
              {editingIndex !== null ? 'Edit Education' : 'Add New Education'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Degree *</label>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., B.Tech in Computer Science & Engineering"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Institution *</label>
                <input
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., Dr. A.P.J. Abdul Kalam Technical University"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Year *</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  className="input-field"
                  placeholder="e.g., 2020 - 2023 or 2025"
                />
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  {editingIndex !== null ? 'Update' : 'Add'} Education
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

        {/* Education List */}
        <div className="space-y-4">
          {!profile.education || profile.education.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                No education added yet. Add your first education!
              </p>
            </div>
          ) : (
            profile.education.map((edu, index) => (
              <div key={index} className="card p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                    <p className="text-primary-600 dark:text-primary-400 mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</p>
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

export default ManageEducation;


