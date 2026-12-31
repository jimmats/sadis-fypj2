import { useContext, useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "../components/dashboard/areaTable/AreaTable.scss"; // Import the existing area table styling
import EditBioData from "./EditBioData"; // Import EditBioData component
import { UserContext } from "../UserContext";

function PatientProfile() {
  const { user } = useContext(UserContext);
  const patientID = user.patientID; // Get the patientID from route parameters
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const [showBioData, setShowBioData] = useState(false); // State to show/hide bio data
  const [showEditBioDataModal, setShowEditBioDataModal] = useState(false); // State to show/hide EditBioData modal

  const fetchPatientData = async (patientID) => {
    try {
      const response = await axios.get(`/patient/view_patient/${patientID}`);
      setPatient(response.data);
      setLoading(false); // Set loading to false once data is fetched
    } catch (error) {
      console.error("Error fetching patient details:", error);
      setLoading(false); // Set loading to false if there is an error
    }
  };

  useEffect(() => {
    if (patientID) {
      fetchPatientData(patientID);
    }
  }, [patientID]);

  const handleViewBioData = () => {
    setShowBioData(!showBioData); // Toggle bio data visibility
  };

  const handleEditBioData = () => {
    setShowEditBioDataModal(true);
  };

  const closeEditBioDataModal = () => {
    setShowEditBioDataModal(false);
  };

  // Function to refresh patient data
  const refreshPatientData = () => {
    fetchPatientData(patientID);
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.autoTable({
      head: [['Field', 'Value']],
      body: [
        ['Patient ID', patient.patientID],
        ['First Name', patient.firstName],
        ['Last Name', patient.lastName],
        ['Date of Birth', new Date(patient.dob).toLocaleDateString()],
        ['Gender', patient.gender],
        ['Marital Status', patient.maritalStatus],
        ['Address', patient.address],
        ['Phone Number', patient.phoneNumber],
        ['Email', patient.email],
        ['Next of Kin', patient.nextOfKin],
        ['Next of Kin Contact', patient.nextOfKinContact],
        ['Next of Kin Relationship', patient.nextOfKinRelationship],
      ],
    });
    doc.save(`${patient.firstName} ${patient.lastName}-BioData.pdf`);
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
          <span className="mx-4">{patient.patientID}</span> :{" "}
          <span className="mx-4">{patient.firstName}</span>{" "}
          <span>{patient.lastName}</span>
        </h4>
        <div className="mt-3">
          <button onClick={handleViewBioData} className="primary2 rounded-2xl mb-10">
            {showBioData ? "Hide Bio Data" : "View Bio Data"}
          </button>
          <button onClick={handleDownload} className="primary2 rounded-2xl ml-2">
            Download as PDF
          </button>
        </div>
      </div>

      {showBioData && (
        <div className="data-table-diagram" id="bioDataTable">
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

      {showEditBioDataModal && (
        <EditBioData
          patient={patient}
          closeModal={closeEditBioDataModal}
          refreshPatientData={refreshPatientData}
        />
      )}
    </section>
  );
}

export default PatientProfile;
