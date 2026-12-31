import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import PatientTableAction from './TableAction/PatientTableAction';
import AddIcon from "../assets/icons/add.svg";
import { Link } from 'react-router-dom';

export default function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get('/patient')
      .then(response => setPatients(response.data))
      .catch(error => console.error('Error fetching patients:', error));
  }, []);



  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Patients</h4>
        <Link to="/add_appointment" className="inline-block rounded-2xl p-1 flex justify-center items-center">
        <h5 className='data-table-info text-sm'>Add Patient</h5>
      <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Add Appointment" />
    </Link>
      
      </div>
      <div className="data-table-diagram">
      <table>
            <thead>
                <tr>
                    <th>Patient ID</th>
                    <th>User ID</th>
                    <th>Next of Kin Name</th>
                    <th>Next of Kin Relationship</th>
                    <th>Spoken Languages</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {patients.map(patient => (
                    <tr key={patient.patientID}>
                        <td>{patient.patientID}</td>
                        <td>{patient.userID}</td>
                        <td>{patient.nextOfKinName}</td>
                        <td>{patient.nextOfKinRelationship}</td>
                        <td>{patient.spokenLanguages}</td>
                        <td className="dt-cell-action">
                            <PatientTableAction />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </section>
  );
}
