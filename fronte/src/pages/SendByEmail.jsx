import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Date formatting function
// const formatDate = (dateString) => {
//   const date = new Date(dateString);
//   return date.toLocaleDateString('en-US'); // Change format as needed
// };

const SendByEmail = ({ triageID }) => {
  const [triageDetails, setTriageDetails] = useState(null);
  const [email, setEmail] = useState('');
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

  const handleSendEmail = async () => {
    try {
      await axios.post('/send-email', {
        email: email,
        returnDate: triageDetails.returnDate,
      });
      toast.success('Email sent successfully');
      navigate(-1); // Go back to the previous page
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error('Failed to send email');
    }
  };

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
          {/* Tabs logic */}
        </div>
        <div className="form">
          {/* Form logic */}
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />
        </div>
        <div className="form-group">
          <button onClick={handleSendEmail}>Send Email</button>
        </div>
      </div>
    </div>
  );
};

SendByEmail.propTypes = {
  triageID: PropTypes.string.isRequired,
};

export default SendByEmail;
