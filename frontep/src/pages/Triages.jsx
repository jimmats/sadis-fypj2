import { useContext, useEffect, useState } from "react";
import axios from "axios";
import "../components/dashboard/areaTable/AreaTable.scss"; // Import the existing area table styling
import TriageForm from "./TriageForm";
import TriageTableAction from "./TableAction/TriageTableAction";
import { UserContext } from "../UserContext";

function Triages() {
    const {user} = useContext(UserContext);
  const patientID  = user.patientID; // Get the patientID from route parameters
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const [triages, setTriages] = useState([]);
  const [showTriages, setShowTriages] = useState(false);
  const [showTriageModal, setShowTriageModal] = useState(false);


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


  const handleViewTriages = () => {
    setShowTriages(!showTriages); // Toggle triages visibility
  };


  const closeTriageModal = () => {
    setShowTriageModal(false);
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
        <h4 className="data-table-title">Triages</h4>
        <h4 className="data-table-info mb-3">
          <span className="mx-4">{patient.patientID}</span>
          <span className="mx-4">{patient.firstName}</span> 
          <span>{patient.lastName}</span>
        </h4>
        <div className="mt-3">
          <button onClick={handleViewTriages} className="mx-4 primary2 rounded-2xl mb-10">
            {showTriages ? "Hide Triage" : "Show Triage"}
          </button>
        </div>
      </div>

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

    </section>
  );
}

export default Triages;
