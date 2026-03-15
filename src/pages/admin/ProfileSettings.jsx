import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiUpload, FiUser } from 'react-icons/fi';
import { profileAPI } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5001';

const ProfileSettings = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    bio: '',
    title: 'Software Engineer',
    tagline: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await profileAPI.get();
      setProfile(response.data);
      setFormData({
        bio: response.data.bio || '',
        title: response.data.title || 'Software Engineer',
        tagline: response.data.tagline || '',
      });
      if (response.data.profileImage) {
        setImagePreview(`${API_BASE_URL}${response.data.profileImage}`);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const response = await profileAPI.update(formData);
      setProfile(response.data);
      setToast({ message: 'Profile updated successfully!', type: 'success' });
    } catch (error) {
      setToast({ 
        message: error.response?.data?.message || 'Failed to update profile', 
        type: 'error' 
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setToast({ message: 'Please select an image file', type: 'error' });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setToast({ message: 'Image size should be less than 5MB', type: 'error' });
      return;
    }

    // Preview the image
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload the image directly
    await uploadImage(file);
  };

  const handleDeleteImage = async () => {
    if (window.confirm('Are you sure you want to delete your profile photo?')) {
      try {
        const response = await profileAPI.update({ profileImage: '' });
        setProfile(response.data);
        setImagePreview(null);
        setToast({ message: 'Profile photo deleted successfully!', type: 'success' });
      } catch (error) {
        setToast({ message: 'Failed to delete photo', type: 'error' });
      }
    }
  };

  const uploadImage = async (file) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await profileAPI.uploadImage(formData);
      setProfile(response.data.profile);
      setImagePreview(`${API_BASE_URL}${response.data.imageUrl}`);
      setToast({ message: 'Profile image updated successfully!', type: 'success' });
    } catch (error) {
      setToast({ 
        message: error.response?.data?.message || 'Failed to upload image', 
        type: 'error' 
      });
    } finally {
      setUploading(false);
    }
  };

  const handleResumeChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (file.type !== 'application/pdf') {
      setToast({ message: 'Please select a PDF file', type: 'error' });
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setToast({ message: 'Resume size should be less than 10MB', type: 'error' });
      return;
    }

    await uploadResume(file);
  };

  const uploadResume = async (file) => {
    setUploadingResume(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/profile/upload-resume`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();
      
      if (response.ok) {
        setProfile(data.profile);
        setToast({ message: 'Resume uploaded successfully!', type: 'success' });
      } else {
        throw new Error(data.message || 'Failed to upload resume');
      }
    } catch (error) {
      setToast({ 
        message: error.message || 'Failed to upload resume', 
        type: 'error' 
      });
    } finally {
      setUploadingResume(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container-custom max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4"
          >
            <FiArrowLeft /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold">Profile Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Update your profile photo and information
          </p>
        </div>

        {/* Profile Information */}
        <div className="card p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title / Role *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Software Engineer, Full Stack Developer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Tagline (Home Page)
              </label>
              <input
                type="text"
                name="tagline"
                value={formData.tagline}
                onChange={handleInputChange}
                className="input-field"
                placeholder="e.g., Building responsive web applications with React.js"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Bio / About (About Page) *
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={8}
                className="input-field resize-none"
                placeholder="Write about yourself, your experience, skills, and what you're passionate about..."
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                This will appear on your About page
              </p>
            </div>

            <button
              onClick={handleSaveProfile}
              disabled={saving}
              className="btn-primary disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Profile Information'}
            </button>
          </div>
        </div>

        {/* Profile Image Upload */}
        <div className="card p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6">Profile Photo</h2>
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Image Preview */}
            <div className="relative flex-shrink-0">
              <div className="w-48 h-48 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 shadow-lg">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    style={{ 
                      display: 'block',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FiUser className="w-24 h-24 text-gray-400" />
                  </div>
                )}
              </div>
              {uploading && (
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
                </div>
              )}
            </div>

            {/* Upload/Delete Buttons */}
            <div className="flex-1">
              {imagePreview ? (
                <>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <label
                      htmlFor="profile-image-replace"
                      className="btn-primary inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FiUpload /> {uploading ? 'Uploading...' : 'Replace Photo'}
                    </label>
                    <button
                      onClick={handleDeleteImage}
                      disabled={uploading}
                      className="px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 font-medium rounded-lg transition-colors disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                  <input
                    id="profile-image-replace"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={uploading}
                  />
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      ✅ Photo uploaded successfully!
                    </p>
                    <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                      • Click "Replace Photo" to upload a new image
                      <br />
                      • Click "Delete" to remove photo
                      <br />
                      • Maximum file size: 5MB
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <label
                    htmlFor="profile-image"
                    className={`btn-primary inline-flex items-center gap-2 cursor-pointer ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <FiUpload /> {uploading ? 'Uploading...' : 'Upload Photo'}
                  </label>
                  <input
                    id="profile-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    disabled={uploading}
                  />
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                    Recommended: Square image, at least 400x400px
                    <br />
                    Maximum file size: 5MB
                    <br />
                    Supported formats: JPG, PNG, GIF
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Resume Upload */}
        <div className="card p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6">Resume / CV</h2>
          
          <div className="space-y-4">
            {profile?.resumeUrl && (
              <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-green-600 text-2xl">📄</div>
                <div className="flex-1">
                  <p className="font-medium">Resume uploaded</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Your resume is available for download on the About page
                  </p>
                </div>
                <a
                  href={`${API_BASE_URL}${profile.resumeUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View
                </a>
              </div>
            )}

            <div>
              <label
                htmlFor="resume-upload"
                className={`btn-primary inline-flex items-center gap-2 cursor-pointer ${
                  uploadingResume ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <FiUpload /> {profile?.resumeUrl ? 'Update Resume' : 'Upload Resume'}
              </label>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf"
                onChange={handleResumeChange}
                className="hidden"
                disabled={uploadingResume}
              />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                Maximum file size: 10MB
                <br />
                Supported format: PDF only
                <br />
                💡 <strong>Tip:</strong> Name your file professionally (e.g., "Pallavi_Sahu_Resume.pdf")
              </p>
              {uploadingResume && (
                <div className="flex items-center gap-2 mt-2 text-primary-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary-600"></div>
                  <span className="text-sm">Uploading resume...</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4">How it works</h3>
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <div>
              <p className="font-semibold mb-2">📸 Profile Photo:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Appears on About page</li>
                <li>Use square image (400x400px+)</li>
                <li>Maximum 5MB</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">📄 Resume:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Downloadable from About page</li>
                <li>PDF format only</li>
                <li>Maximum 10MB</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default ProfileSettings;

