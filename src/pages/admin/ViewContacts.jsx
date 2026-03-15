import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiMail, FiTrash2, FiEye } from 'react-icons/fi';
import { contactAPI } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Toast from '../../components/Toast';

const ViewContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await contactAPI.getAll();
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (contact) => {
    setSelectedContact(contact);
    
    // Mark as read if it's new
    if (contact.status === 'new') {
      try {
        await contactAPI.updateStatus(contact._id, { status: 'read' });
        fetchContacts();
      } catch (error) {
        console.error('Error updating contact status:', error);
      }
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await contactAPI.updateStatus(id, { status, responded: status === 'responded' });
      setToast({ message: 'Status updated successfully!', type: 'success' });
      fetchContacts();
      if (selectedContact && selectedContact._id === id) {
        setSelectedContact({ ...selectedContact, status });
      }
    } catch (error) {
      setToast({ message: 'Failed to update status', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact submission?')) {
      try {
        await contactAPI.delete(id);
        setToast({ message: 'Contact deleted successfully!', type: 'success' });
        if (selectedContact && selectedContact._id === id) {
          setSelectedContact(null);
        }
        fetchContacts();
      } catch (error) {
        setToast({ message: 'Failed to delete contact', type: 'error' });
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const filteredContacts = filter === 'all'
    ? contacts
    : contacts.filter(c => c.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container-custom max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4"
          >
            <FiArrowLeft /> Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold">Contact Submissions</h1>
        </div>

        {/* Filter */}
        <div className="flex gap-4 mb-6">
          {['all', 'new', 'read', 'responded'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${
                filter === status
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {status} ({status === 'all' ? contacts.length : contacts.filter(c => c.status === status).length})
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Contacts List */}
          <div className="space-y-4">
            {filteredContacts.length === 0 ? (
              <div className="card p-8 text-center">
                <FiMail className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500 dark:text-gray-400">
                  No {filter !== 'all' && filter} contact submissions yet.
                </p>
              </div>
            ) : (
              filteredContacts.map((contact) => (
                <div
                  key={contact._id}
                  className={`card p-6 cursor-pointer transition-all ${
                    selectedContact?._id === contact._id
                      ? 'ring-2 ring-primary-500'
                      : ''
                  }`}
                  onClick={() => handleView(contact)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">{contact.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      contact.status === 'new'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                        : contact.status === 'read'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    }`}>
                      {contact.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {contact.email}
                  </p>
                  <p className="text-sm font-medium mb-2">{contact.subject}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {contact.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-3">
                    {new Date(contact.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>

          {/* Contact Details */}
          <div className="lg:sticky lg:top-4 lg:self-start">
            {selectedContact ? (
              <div className="card p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold">Message Details</h2>
                  <button
                    onClick={() => handleDelete(selectedContact._id)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                  >
                    <FiTrash2 />
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</label>
                    <p className="text-lg">{selectedContact.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</label>
                    <p className="text-lg">
                      <a
                        href={`mailto:${selectedContact.email}`}
                        className="text-primary-600 hover:underline"
                      >
                        {selectedContact.email}
                      </a>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Subject</label>
                    <p className="text-lg">{selectedContact.subject}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Message</label>
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line mt-2">
                      {selectedContact.message}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Received</label>
                    <p className="text-sm">{new Date(selectedContact.createdAt).toLocaleString()}</p>
                  </div>
                </div>

                {/* Status Actions */}
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400 block mb-2">
                    Update Status
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusChange(selectedContact._id, 'read')}
                      disabled={selectedContact.status === 'read'}
                      className="btn-secondary flex-1 disabled:opacity-50"
                    >
                      Mark as Read
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedContact._id, 'responded')}
                      disabled={selectedContact.status === 'responded'}
                      className="btn-primary flex-1 disabled:opacity-50"
                    >
                      Mark as Responded
                    </button>
                  </div>
                </div>

                {/* Quick Reply */}
                <div className="mt-6">
                  <a
                    href={`mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <FiMail /> Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="card p-12 text-center">
                <FiEye className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500 dark:text-gray-400">
                  Select a contact to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default ViewContacts;


