import { useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss"; 
import { toast } from 'react-hot-toast';

const EditBioData = ({ patient, closeModal, refreshPatientData }) => {
  const formatDate = (date) => {
    return new Date(date).toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    firstName: patient.firstName,
    lastName: patient.lastName,
    dob: formatDate(patient.dob),
    gender: patient.gender,
    maritalStatus: patient.maritalStatus,
    address: patient.address,
    phoneNumber: patient.phoneNumber,
    email: patient.email,
    nextOfKin: patient.nextOfKin,
    nextOfKinContact: patient.nextOfKinContact,
    nextOfKinRelationship: patient.nextOfKinRelationship,
  });

  const [activeTab, setActiveTab] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      axios.post(`/patient/edit_patient/${patient.patientID}`, formData);
      closeModal();
      toast.success('Bio Data edited successfully'); 
      refreshPatientData();
    } catch (error) {
      console.error('Error updating patient data:', error);
      toast.error('Failed to edit BioData, try again');
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={closeModal}>
          &times;
        </span>
        <h2>Edit Bio Data</h2>
        <div className="tabs">
          <button
            className={activeTab === 0 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(0)}
          >
            Personal Info
          </button>
          <button
            className={activeTab === 1 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(1)}
          >
            Contact Info
          </button>
          <button
            className={activeTab === 2 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(2)}
          >
            Next of Kin
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {activeTab === 0 && (
            <div>
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  disabled
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="form-group">
                <label>Marital Status</label>
                <select
                  name="maritalStatus"
                  value={formData.maritalStatus}
                  onChange={handleChange}
                  required
                >
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>
              </div>
              <button type="button" onClick={() => setActiveTab(1)} className="primary2 rounded-2xl">
                Next
              </button>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  disabled
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled
                />
              </div>
              <button type="button" onClick={() => setActiveTab(2)} className="primary2 rounded-2xl">
                Next
              </button>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <div className="form-group">
                <label>Next of Kin</label>
                <input
                  type="text"
                  name="nextOfKin"
                  value={formData.nextOfKin}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Next of Kin Contact</label>
                <input
                  type="text"
                  name="nextOfKinContact"
                  value={formData.nextOfKinContact}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Next of Kin Relationship</label>
                <input
                  type="text"
                  name="nextOfKinRelationship"
                  value={formData.nextOfKinRelationship}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="primary2 rounded-2xl">
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

EditBioData.propTypes = {
  patient: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  refreshPatientData: PropTypes.func.isRequired,
};

export default EditBioData;
