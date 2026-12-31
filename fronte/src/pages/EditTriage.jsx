import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss"; 
import { toast } from 'react-hot-toast';
import { useNavigate, useLocation } from 'react-router-dom';

const EditTriage = ({ triageID, refreshTriageData }) => {
  const [formData, setFormData] = useState({
    doctorName: '',
    lmp: '',
    bp: '',
    muac: '',
    para: '',
    abortions: '',
    temperature: '',
    height: '',
    weight: '',
    gravida: '',
    edd: '',
    hivStatus: '',
    fundalHeight: '',
    weeksOfAmenorrhea: '',
    presentation: '',
    lie: '',
    position: '',
    returnDate: '',
    fetalHeart: '',
    relationToBrim: '',
    triageDate: '', // Add triageDate to the formData state
  });

  const location = useLocation();
  const patientID  = location.state || {};
  console.log(patientID);

  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTriageDetails = async () => {
      try {
        const response = await axios.get(`/triage/view_triage/${triageID}`);
        const data = response.data;
        
        // Format the dates to "yyyy-MM-dd"
        const formattedData = {
          ...data,
          lmp: data.lmp ? new Date(data.lmp).toISOString().split('T')[0] : '',
          edd: data.edd ? new Date(data.edd).toISOString().split('T')[0] : '',
          returnDate: data.returnDate ? new Date(data.returnDate).toISOString().split('T')[0] : '',
          triageDate: data.triageDate ? new Date(data.triageDate).toISOString().split('T')[0] : '' // Format triageDate
        };

        setFormData(formattedData);
      } catch (error) {
        console.error('Error fetching triage details:', error);
        toast.error('Failed to fetch triage details');
      }
    };

    fetchTriageDetails();
  }, [triageID]);

  const handleCloseModal = () => {
    navigate(`/view_patient/${patientID}`); // Go back to the previous page
  };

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
      // Remove 'date' from formData before sending
    //   const { date, ...dataToUpdate } = formData;
      await axios.post(`/triage/edit_triage/${triageID}`,formData);
      handleCloseModal();
      toast.success('Triage updated successfully');
      refreshTriageData;
    } catch (error) {
      console.error('Error updating triage:', error);
      toast.error('Failed to update triage, please try again');
    }
  };

  const handleNext = () => {
    setActiveTab((prevTab) => prevTab + 1);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={handleCloseModal}>
          &times;
        </span>
        <h2>Edit Triage</h2>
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
                  value={formData.doctorName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Normal Menstrual Period</label>
                <input
                  type="date"
                  name="lmp"
                  value={formData.lmp}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]} // Prevent future dates
                />
              </div>
              <div className="form-group">
                <label>BP (mmHg/mmHg)</label>
                <input
                  type="text"
                  name="bp"
                  value={formData.bp}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>MUAC (cm)</label>
                <input
                  type="text"
                  name="muac"
                  value={formData.muac}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Parity (Para)</label>
                <input
                  type="number"
                  name="para"
                  value={formData.para}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Abortions</label>
                <input
                  type="number"
                  name="abortions"
                  value={formData.abortions}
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
                <label>Temperature (°C)</label>
                <input
                  type="number"
                  step="0.01"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Height (cm)</label>
                <input
                  type="number"
                  step="0.01"
                  name="height"
                  value={formData.height}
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
                  value={formData.weight}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Gravida</label>
                <input
                  type="number"
                  name="gravida"
                  value={formData.gravida}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Estimated Due Date</label>
                <input
                  type="date"
                  name="edd"
                  value={formData.edd}
                  onChange={handleChange}
                  readOnly // Calculated from LMP
                />
              </div>
              <div className="form-group">
                <label>HIV Status</label>
                <select
                  name="hivStatus"
                  value={formData.hivStatus}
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
                  value={formData.fundalHeight}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Weeks of Amenorrhea</label>
                <input
                  type="number"
                  name="weeksOfAmenorrhea"
                  value={formData.weeksOfAmenorrhea}
                  onChange={handleChange}
                  readOnly // Calculated from LMP
                />
              </div>
              <div className="form-group">
                <label>Presentation</label>
                <input
                  type="text"
                  name="presentation"
                  value={formData.presentation}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Lie</label>
                <input
                  type="text"
                  name="lie"
                  value={formData.lie}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Position</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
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
                  value={formData.returnDate}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Fetal Heart (bpm)</label>
                <input
                  type="number"
                  name="fetalHeart"
                  value={formData.fetalHeart}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Relation to Brim</label>
                <input
                  type="text"
                  name="relationToBrim"
                  value={formData.relationToBrim}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Triage Date</label>
                <input
                  type="date"
                  name="triageDate"
                  value={formData.triageDate}
                  onChange={handleChange}
                  readOnly // Triage date should not be changed
                />
              </div>
              <button onClick={handleSubmit} className="primary2 rounded-2xl">
                Submit
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

EditTriage.propTypes = {
  triageID: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  refreshTriageData: PropTypes.func.isRequired,
};

export default EditTriage;
