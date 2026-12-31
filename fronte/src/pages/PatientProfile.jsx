import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../components/dashboard/areaTable/AreaTable.scss"; // Import the existing area table styling
import TriageForm from "./TriageForm";
import EditBioData from "./EditBioData"; // Import EditBioData component
import TriageTableAction from "./TableAction/TriageTableAction";

function PatientProfile() {
  const { patientID } = useParams(); // Get the patientID from route parameters
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const [showBioData, setShowBioData] = useState(false); // State to show/hide bio data
  const [triages, setTriages] = useState([]);
  const [showTriages, setShowTriages] = useState(false);
  const [showTriageModal, setShowTriageModal] = useState(false);
  const [showEditBioDataModal, setShowEditBioDataModal] = useState(false); // State to show/hide EditBioData modal

  const fetchPatientData = async (patientID) => {
    try {
      const response = await axios.get(`/patient/view_patient/${patientID}`);
      setPatient(response.data);
      setLoading(false); // Set loading to false once data is fetched
    } catch (error) {
      console.error('Error fetching patient details:', error);
      setLoading(false); // Set loading to false if there is an error
    }
  };

  const fetchTriages = async (patientID) => {
    try {
      const response = await axios.get(`/triage/get_triages/${patientID}`);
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
    setShowTriageModal(true);
  };

  const handleEditBioData = () => {
    setShowEditBioDataModal(true);
  };

  const closeTriageModal = () => {
    setShowTriageModal(false);
  };

  const closeEditBioDataModal = () => {
    setShowEditBioDataModal(false);
  };

  // Function to refresh patient data
  const refreshPatientData = () => {
    fetchPatientData(patientID);
  };

  // Function to refresh triages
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
          <button onClick={handleViewBioData} className="primary2 rounded-2xl mb-10">
            {showBioData ? "Hide Bio Data" : "View Bio Data"}
          </button>
          <button onClick={handleViewTriages} className="mx-4 primary2 rounded-2xl mb-10">
            {showTriages ? "Hide Triage" : "Show Triage"}
          </button>
          <button onClick={handleAddTriage} className="mx-20 primary2 rounded-2xl add-triage-button">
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
          <button onClick={handleEditBioData} className="primary2 rounded-2xl mt-4">
            Edit
          </button>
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
                  <th>Action</th>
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
                    <td className="dt-cell-action">
                    <TriageTableAction triageID={triage.triageID} patientID={patientID} onTriageDeleted={fetchTriages}/>
                </td>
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

      {showTriageModal && (
        <TriageForm 
          patientID={patient.patientID} 
          patientName={`${patient.firstName} ${patient.lastName}`}
          phoneNumber={patient.phoneNumber}
          closeModal={closeTriageModal} 
          refreshTriages={refreshTriages} 
        />
      )}

      {showEditBioDataModal && (
        <EditBioData 
          patientID={patient.patientID}
          closeModal={closeEditBioDataModal} 
          refreshPatientData={refreshPatientData} 
        />
      )}
    </section>
  );
}

export default PatientProfile;
