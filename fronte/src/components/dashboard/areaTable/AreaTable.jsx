import { useEffect, useState } from 'react';
import axios from 'axios';
import "./AreaTable.scss";
import AppTableAction from '../../../pages/TableAction/PatientTableAction';

const AreaTable = () => {
  const [patients, setPatients] = useState([]);

  const fetchPatients = async () => {
    try {
      const response = await axios.get('/patient');
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title text-center">Patients</h4>
      </div>
      <div className="mt-5 data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Date of Birth</th>
              <th>Phone Number</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => {
              const formattedDob = new Date(patient.dob).toISOString().split('T')[0];
              return (
                <tr key={patient.patientID}>
                  <td>{patient.patientID}</td>
                  <td>{patient.firstName}</td>
                  <td>{patient.lastName}</td>
                  <td>{formattedDob}</td>
                  <td>{patient.phoneNumber}</td>
                  <td className="dt-cell-action">
                    <AppTableAction patientID={patient.patientID} onPatientDeleted={fetchPatients}/>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AreaTable;
