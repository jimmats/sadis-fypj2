import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import PatientTableAction from './TableAction/PatientTableAction';
import AddIcon from "../assets/icons/add.svg";
import { Link } from 'react-router-dom';
import pregnant from "../assets/images/pregnant.png";     

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');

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

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  const filteredPatients = patients.filter(patient => {
    const fullName = `${patient.firstName} ${patient.lastName}`.toLowerCase();
    return fullName.includes(search.toLowerCase());
  });

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title text-center">Patients</h4>
        <span className="sidebar-brand-text flex items-center justify-center">
          <img className="h-30 w-20 mb-10" src={ pregnant } alt="pregnant"/>
          </span>
        <Link to="/add_patients" className="inline-block rounded-2xl p-1 flex justify-center items-center">
          <h5 className='data-table-info text-sm'>Add Patient</h5>
          <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Add patient" />
        </Link>
      </div>
      <div className="mt-5 data-table-search">
        <input 
          type="text" 
          value={search} 
          onChange={handleSearchChange} 
          placeholder="Search by first or last name" 
        />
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
            {filteredPatients.map(patient => {
              const formattedDob = new Date(patient.dob).toISOString().split('T')[0];
              return (
                <tr key={patient.patientID}>
                  <td>{patient.patientID}</td>
                  <td>{patient.firstName}</td>
                  <td>{patient.lastName}</td>
                  <td>{formattedDob}</td>
                  <td>{patient.phoneNumber}</td>
                  <td className="dt-cell-action">
                    <PatientTableAction patientID={patient.patientID} onPatientDeleted={fetchPatients}/>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
