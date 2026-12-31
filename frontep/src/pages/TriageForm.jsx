import { useState, useContext } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { UserContext } from "../UserContext";
import "./TriageForm.scss"; // Import the styles for the form
import { toast } from 'react-hot-toast';

function TriageForm({ patientID,patientName, phoneNumber, closeModal, refreshTriages }) {
  const { user } = useContext(UserContext); // Get the user context

  // Function to calculate 2 weeks from today
  const getReturnDate = () => {
    const today = new Date();
    const returnDate = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000); // Adding 14 days
    return returnDate.toISOString().split("T")[0]; // Format to YYYY-MM-DD
  };

  const [triageDetails, setTriageDetails] = useState({
    patientID: patientID,
    userID: user.id, // Get user ID from context
    doctorName: "",
    lmp: "",
    bp: "",
    bmi: "",
    muac: "",
    para: "",
    abortions: "",
    temperature: "",
    height: "",
    weight: "",
    gravida: "",
    edd: "",
    triageDate: new Date().toISOString().split("T")[0], // Today's date
    hivStatus: "",
    fundalHeight: "",
    weeksOfAmenorrhea: "",
    presentation: "",
    lie: "",
    position: "",
    date: new Date().toISOString().split("T")[0], // Today's date
    returnDate: getReturnDate(), // Predetermined return date
    fetalHeart: "",
    relationToBrim: "",
  });

  const [activeTab, setActiveTab] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "lmp") {
      const lmpDate = new Date(value);
      const eddDate = new Date(lmpDate);
      eddDate.setDate(eddDate.getDate() + 280); // 280 days = 40 weeks
      const formattedEDD = eddDate.toISOString().split("T")[0];

      const today = new Date();
      const timeDiff = today - lmpDate;
      const weeksOfAmenorrhea = Math.floor(timeDiff / (1000 * 60 * 60 * 24 * 7)); // Calculate weeks

      setTriageDetails((prevDetails) => ({
        ...prevDetails,
        [name]: value,
        edd: formattedEDD,
        weeksOfAmenorrhea: weeksOfAmenorrhea,
      }));
    } else {
      setTriageDetails((prevDetails) => ({
        ...prevDetails,
        [name]: value,
      }));
    }
  };

  const handleNext = () => {
    setActiveTab((prevTab) => prevTab + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const bmi = (
      parseFloat(triageDetails.weight) /
      ((parseFloat(triageDetails.height) / 100) ** 2)
    ).toFixed(2);
    try {
      await axios.post(`/triage/add_triage/${patientID}`, {
        ...triageDetails,
        bmi: bmi,
      });

      // Send notification after successful triage addition
      await axios.post('/send-notification', {
        phoneNumber: phoneNumber.startsWith('0') ? `+256${phoneNumber.slice(1)}` : phoneNumber,
        returnDate: triageDetails.returnDate,
        patientName: patientName,
      });

      closeModal();
      toast.success('Triage Added Successfully');
      refreshTriages(); // Refresh the triages list
    } catch (error) {
      console.error("Error adding triage details:", error);
      toast.error('Failed to add triage');
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={closeModal}>
          &times;
        </span>
        <h2>Add Triage</h2>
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
        <form onSubmit={handleSubmit}>
          {activeTab === 0 && (
            <div>
              <div className="form-group">
                <label>Doctor Name</label>
                <input
                  type="text"
                  name="doctorName"
                  value={triageDetails.doctorName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Last Normal Menstrual Period</label>
                <input
                  type="date"
                  name="lmp"
                  value={triageDetails.lmp}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]} // Prevent future dates
                />
              </div>
              <div className="form-group">
                <label>BP (mmHg/mmHg)</label>
                <input
                  type="text"
                  name="bp"
                  value={triageDetails.bp}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>MUAC (cm)</label>
                <input
                  type="text"
                  name="muac"
                  value={triageDetails.muac}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Parity (Para)</label>
                <input
                  type="number"
                  name="para"
                  value={triageDetails.para}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Abortions</label>
                <input
                  type="number"
                  name="abortions"
                  value={triageDetails.abortions}
                  onChange={handleChange}
                />
              </div>
              <button type="button" onClick={handleNext} className="primary2 rounded-2xl">
                Next
              </button>
            </div>
          )}
          {activeTab === 1 && (
            <div>
              <div className="form-group">
                <label>Temperature (deg celsius)</label>
                <input
                  type="number"
                  step="0.01"
                  name="temperature"
                  value={triageDetails.temperature}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  step="0.01"
                  name="height"
                  value={triageDetails.height}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  step="0.01"
                  name="weight"
                  value={triageDetails.weight}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Gravida</label>
                <input
                  type="number"
                  name="gravida"
                  value={triageDetails.gravida}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Estimated Due Date</label>
                <input
                  type="date"
                  name="edd"
                  value={triageDetails.edd}
                  onChange={handleChange}
                  readOnly // Calculated from LMP
                />
              </div>
              <div className="form-group">
                <label>HIV Status</label>
                <select
                  name="hivStatus"
                  value={triageDetails.hivStatus}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="positive suppressed">Positive Suppressed</option>
                  <option value="positive non suppressed">Positive Non Suppressed</option>
                  <option value="negative">Negative</option>
                </select>
              </div>
              <button type="button" onClick={handleNext} className="primary2 rounded-2xl">
                Next
              </button>
            </div>
          )}
          {activeTab === 2 && (
            <div>
              <div className="form-group">
                <label>Fundal Height (cm)</label>
                <input
                  type="number"
                  name="fundalHeight"
                  value={triageDetails.fundalHeight}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Weeks of Amenorrhea</label>
                <input
                  type="number"
                  name="weeksOfAmenorrhea"
                  value={triageDetails.weeksOfAmenorrhea}
                  onChange={handleChange}
                  readOnly // Calculated from LMP
                />
              </div>
              <div className="form-group">
                <label>Presentation</label>
                <input
                  type="text"
                  name="presentation"
                  value={triageDetails.presentation}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Lie</label>
                <input
                  type="text"
                  name="lie"
                  value={triageDetails.lie}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Position</label>
                <input
                  type="text"
                  name="position"
                  value={triageDetails.position}
                  onChange={handleChange}
                />
              </div>
              <button type="button" onClick={handleNext} className="primary2 rounded-2xl">
                Next
              </button>
            </div>
          )}
          {activeTab === 3 && (
            <div>
              <div className="form-group">
                <label>Return Date</label>
                <input
                  type="date"
                  name="returnDate"
                  value={triageDetails.returnDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]} // Prevent past dates
                />
              </div>
              <div className="form-group">
                <label>Fetal Heart (bpm)</label>
                <input
                  type="number"
                  name="fetalHeart"
                  value={triageDetails.fetalHeart}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Relation to Brim</label>
                <input
                  type="text"
                  name="relationToBrim"
                  value={triageDetails.relationToBrim}
                  onChange={handleChange}
                />
              </div>
              <button type="submit" className="primary2 rounded-2xl">
                Submit
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

TriageForm.propTypes = {
  patientID: PropTypes.string.isRequired,
  patientName: PropTypes.string.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  refreshTriages: PropTypes.func.isRequired,
};

export default TriageForm;
