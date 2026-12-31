import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss"; 
import { toast } from 'react-hot-toast';


const EditBioData = ({ closeModal, refreshPatientData, patientID }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    maritalStatus: '',
    address: '',
    phoneNumber: '',
    email: '',
    nextOfKin: '',
    nextOfKinContact: '',
    nextOfKinRelationship: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const response = await axios.get(`/patient/get-patient/${patientID}`);
        const patient = response.data;

        if (patient) {
          setFormData({
            firstName: patient.firstName || '',
            lastName: patient.lastName || '',
            dob: patient.dob ? patient.dob.split('T')[0] : '',
            gender: patient.gender || '',
            maritalStatus: patient.maritalStatus || '',
            address: patient.address || '',
            phoneNumber: patient.phoneNumber || '',
            email: patient.email || '',
            nextOfKin: patient.nextOfKin || '',
            nextOfKinContact: patient.nextOfKinContact || '',
            nextOfKinRelationship: patient.nextOfKinRelationship || '',
          });
        }
      } catch (error) {
        console.error('Error fetching patient data:', error);
        toast.error('Failed to fetch patient data');
      } finally {
        setLoading(false);
      }
    };
    fetchPatientData();
  }, [patientID]);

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
      const response = await axios.post(`/patient/edit_patient/${patientID}`, formData);
  
      if (response.status === 200) {
        toast.success('Bio Data edited successfully');
        refreshPatientData();
        closeModal(); // Close the modal after successful update
      } else {
        toast.error('Failed to update bio data');
      }
    } catch (error) {
      console.error('Error updating patient data:', error);
      toast.error('Failed to edit BioData, try Again');
    }
  };
  

  const handleCloseModal = () => {
    closeModal();
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={handleCloseModal}>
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
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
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
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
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
                />
              </div>
              <button type="button" onClick={() => setActiveTab(2)} className="primary2 rounded-2xl">
                Next
              </button>
              <button type="button" onClick={() => setActiveTab(0)} className="primary2 rounded-2xl">
                Previous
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
                  type="tel"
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
              <button type="button" onClick={() => setActiveTab(1)} className="primary2 rounded-2xl">
                Previous
              </button>
              <button onClick={handleSubmit} className="primary2 rounded-2xl">
                Save
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

EditBioData.propTypes = {
  closeModal: PropTypes.func.isRequired,
  refreshPatientData: PropTypes.func.isRequired,
  patientID: PropTypes.string.isRequired,
};

export default EditBioData;
