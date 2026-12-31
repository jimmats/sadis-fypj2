import { useState, useEffect } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';
import { toast } from 'react-hot-toast';

const UserDetailsModal = ({ userDetails, onClose }) => {
  const [details, setDetails] = useState({});

  useEffect(() => {
    // Check if userDetails is an array and extract the first element if it is
    if (Array.isArray(userDetails)) {
      setDetails(userDetails[0]);
    } else {
      setDetails(userDetails);
    }
  }, [userDetails]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setDetails((prevDetails) => ({
      ...prevDetails,
      [name]: val,
    }));
  };

  const handleSave = async () => {
    try {
      await axios.post(`/update_user/${details.id}`, details);
      toast.success('User Updated Successfully');
      onClose();
    } catch (error) {
      console.error('Error updating user details:', error);
      toast.error('Error updating user');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Edit User Details</h2>
        <form>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Username:
              <input
                type="text"
                name="username"
                value={details.username || ''}
                onChange={handleChange}
                disabled
                className="w-full border border-gray-300 p-2 rounded-md"
              />
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              First Name:
              <input
                type="text"
                name="firstName"
                value={details.firstName || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              />
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Last Name:
              <input
                type="text"
                name="lastName"
                value={details.lastName || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              />
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Email:
              <input
                type="email"
                name="email"
                value={details.email || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              />
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Email Status:
              <select
                name="email_status"
                value={details.email_status || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              >
                <option value="verified">Verified</option>
                <option value="not_verified">Not Verified</option>
              </select>
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Verification Status:
              <input
                type="checkbox"
                name="admin_verified"
                checked={!!details.admin_verified}
                onChange={handleChange}
                className="ml-2"
              />
            </label>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              User Type:
              <select
                name="type"
                value={details.type || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              >
                <option value="Admin">Admin</option>
                <option value="healthworker">Health Worker</option>
              </select>
            </label>
          </div>
          <div className="flex justify-end space-x-4">
            <button
              className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
              type="button"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              className="bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600"
              type="button"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

UserDetailsModal.propTypes = {
  userDetails: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.arrayOf(PropTypes.object)
  ]).isRequired,
  onClose: PropTypes.func.isRequired
};

export default UserDetailsModal;
