import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
// import { UserContext } from "../UserContext"; // Import UserContext
import "../components/dashboard/areaTable/AreaTable.scss"; // Import the existing area table styling
import TriageForm from "./TriageForm";

function PatientProfile() {
  const { patientID } = useParams(); // Get the patientID from route parameters
  // const { user } = useContext(UserContext); // Get the user context
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const [showBioData, setShowBioData] = useState(false); // State to show/hide bio data
  const [triages, setTriages] = useState([]);
  const [showTriages, setShowTriages] = useState(false);
  const [showModal, setShowModal] = useState(false);

  
  const fetchPatientData = async (id) => {
    try {
      const response = await axios.get(`/patient/view_patient/${id}`);
      setPatient(response.data);
      setLoading(false); // Set loading to false once data is fetched
    } catch (error) {
      console.error('Error fetching patient details:', error);
      setLoading(false); // Set loading to false if there is an error
    }
  };

  const fetchTriages = async (id) => {
    try {
      const response = await axios.get(`/triage/get_triages/${id}`);
      setTriages(response.data);
    } catch (error) {
      console.error('Error fetching triages:', error);
    }
  };

  useEffect(() => {
    if (patientID) {
      fetchPatientData(patientID);
      fetchTriages(patientID);
    }
  }, [patientID]);

  const handleViewBioData = () => {
    setShowBioData(!showBioData); // Toggle bio data visibility
  };

  const handleViewTriages = () => {
    setShowTriages(!showTriages); // Toggle triages visibility
  };

  const handleAddTriage = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const refreshTriages = () => {
    fetchTriages(patientID);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!patient) {
    return <div>No patient data available</div>;
  }

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Patient Profile</h4>
        <h4 className="data-table-info mb-3">
          <span className="mx-4">{patient.patientID}</span> : 
          <span className="mx-4">{patient.firstName}</span> 
          <span>{patient.lastName}</span>
        </h4>
        <div className="mt-3">
          <button onClick={handleViewBioData} className="primary2 rounded-2xl">
            {showBioData ? "Hide Bio Data" : "View Bio Data"}
          </button>
          <button onClick={handleViewTriages} className="primary2 rounded-2xl">
            {showTriages ? "Hide Triage" : "Show Triage"}
          </button>
          <button onClick={handleAddTriage} className="primary2 rounded-2xl add-triage-button">
            Add Triage
          </button>
        </div>
      </div>

      {showBioData && (
        <div className="data-table-diagram">
          <table>
            <tbody>
              <tr>
                <th>Patient ID</th>
                <td>{patient.patientID}</td>
              </tr>
              <tr>
                <th>First Name</th>
                <td>{patient.firstName}</td>
              </tr>
              <tr>
                <th>Last Name</th>
                <td>{patient.lastName}</td>
              </tr>
              <tr>
                <th>Date of Birth</th>
                <td>{new Date(patient.dob).toLocaleDateString()}</td>
              </tr>
              <tr>
                <th>Gender</th>
                <td>{patient.gender}</td>
              </tr>
              <tr>
                <th>Marital Status</th>
                <td>{patient.maritalStatus}</td>
              </tr>
              <tr>
                <th>Address</th>
                <td>{patient.address}</td>
              </tr>
              <tr>
                <th>Phone Number</th>
                <td>{patient.phoneNumber}</td>
              </tr>
              <tr>
                <th>Email</th>
                <td>{patient.email}</td>
              </tr>
              <tr>
                <th>Next of Kin</th>
                <td>{patient.nextOfKin}</td>
              </tr>
              <tr>
                <th>Next of Kin Contact</th>
                <td>{patient.nextOfKinContact}</td>
              </tr>
              <tr>
                <th>Next of Kin Relationship</th>
                <td>{patient.nextOfKinRelationship}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {showTriages && (
        <div className="data-table-diagram">
          {triages.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Triage ID</th>
                  <th>Triage Date</th>
                  <th>BP</th>
                  <th>Temperature</th>
                  <th>Height</th>
                  <th>Weight</th>
                  <th>BMI</th>
                  {/* Add more columns as needed */}
                </tr>
              </thead>
              <tbody>
                {triages.map((triage) => (
                  <tr key={triage.triageID}>
                    <td>{triage.triageID}</td>
                    <td>{new Date(triage.triageDate).toLocaleDateString()}</td>
                    <td>{triage.bp}</td>
                    <td>{triage.temperature}</td>
                    <td>{triage.height}</td>
                    <td>{triage.weight}</td>
                    <td>{triage.bmi}</td>
                    {/* Add more fields as needed */}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No triages available.</p>
          )}
        </div>
      )}

      {showModal && (
        <TriageForm 
          patientID={patient.patientID} 
          closeModal={closeModal} 
          refreshTriages={refreshTriages} 
        />
      )}
    </section>
  );
}

export default PatientProfile;
