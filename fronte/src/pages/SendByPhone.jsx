import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

// Date formatting function
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US'); // Change format as needed
};

const SendByPhone = ({ triageID }) => {
  const [triageDetails, setTriageDetails] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    // Fetch triage details when component mounts
    const fetchTriageDetails = async () => {
      try {
        const response = await axios.get(`/triage/view_triage/${triageID}`);
        setTriageDetails(response.data);
      } catch (error) {
        console.error('Error fetching triage details:', error);
        toast.error('Failed to fetch triage details');
      }
    };

    fetchTriageDetails();
  }, [triageID]);

  const handleCloseModal = () => {
    navigate(-1); // Go back to the previous page
  };

  if (!triageDetails) {
    return <div>Loading...</div>;
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={handleCloseModal}>
          &times;
        </span>
        <h2>View Triage Details</h2>
        <div className="tabs">
          <button
            className={activeTab === 0 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(0)}
          >
            Section 1
          </button>
          <button
            className={activeTab === 1 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(1)}
          >
            Section 2
          </button>
          <button
            className={activeTab === 2 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(2)}
          >
            Section 3
          </button>
          <button
            className={activeTab === 3 ? "primary3 rounded-2xl" : "primary4 rounded-2xl"}
            onClick={() => setActiveTab(3)}
          >
            Section 4
          </button>
        </div>
        <div className="form">
          {activeTab === 0 && (
            <div>
              <div className="form-group">
                <label>Doctor Name</label>
                <p>{triageDetails.doctorName}</p>
              </div>
              <div className="form-group">
                <label>Last Normal Menstrual Period</label>
                <p>{formatDate(triageDetails.lmp)}</p>
              </div>
              <div className="form-group">
                <label>BP (mmHg/mmHg)</label>
                <p>{triageDetails.bp}</p>
              </div>
              <div className="form-group">
                <label>MUAC (cm)</label>
                <p>{triageDetails.muac}</p>
              </div>
              <div className="form-group">
                <label>Parity (Para)</label>
                <p>{triageDetails.para}</p>
              </div>
              <div className="form-group">
                <label>Abortions</label>
                <p>{triageDetails.abortions}</p>
              </div>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <div className="form-group">
                <label>Temperature (deg Celsius)</label>
                <p>{triageDetails.temperature}</p>
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <p>{triageDetails.height}</p>
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <p>{triageDetails.weight}</p>
              </div>
              <div className="form-group">
                <label>Gravida</label>
                <p>{triageDetails.gravida}</p>
              </div>
              <div className="form-group">
                <label>Estimated Due Date</label>
                <p>{formatDate(triageDetails.edd)}</p>
              </div>
              <div className="form-group">
                <label>HIV Status</label>
                <p>{triageDetails.hivStatus}</p>
              </div>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <div className="form-group">
                <label>Fundal Height (cm)</label>
                <p>{triageDetails.fundalHeight}</p>
              </div>
              <div className="form-group">
                <label>Weeks of Amenorrhea</label>
                <p>{triageDetails.weeksOfAmenorrhea}</p>
              </div>
              <div className="form-group">
                <label>Presentation</label>
                <p>{triageDetails.presentation}</p>
              </div>
              <div className="form-group">
                <label>Lie</label>
                <p>{triageDetails.lie}</p>
              </div>
              <div className="form-group">
                <label>Position</label>
                <p>{triageDetails.position}</p>
              </div>
            </div>
          )}
          {activeTab === 3 && (
            <div>
              <div className="form-group">
                <label>Return Date</label>
                <p>{formatDate(triageDetails.returnDate)}</p>
              </div>
              <div className="form-group">
                <label>Fetal Heart (bpm)</label>
                <p>{triageDetails.fetalHeart}</p>
              </div>
              <div className="form-group">
                <label>Relation to Brim</label>
                <p>{triageDetails.relationToBrim}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

SendByPhone.propTypes = {
  triageID: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default SendByPhone;
