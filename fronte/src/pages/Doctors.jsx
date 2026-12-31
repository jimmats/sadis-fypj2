import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import DocTableAction from './TableAction/DocTableAction';
import AddIcon from "../assets/icons/add.svg";
import { Link } from 'react-router-dom';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get('/doctor')
      .then(response => setDoctors(response.data))
      .catch(error => console.error('Error fetching doctors:', error));
  }, []);



  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Doctors</h4>
        <Link to="/add_appointment" className="inline-block rounded-2xl p-1 flex justify-center items-center">
        <h5 className='data-table-info text-sm'>Add Doctor</h5>
      <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Add Doctor" />
    </Link>
      
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Biography</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map(doctor => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td><img src={doctor.image} alt="Doctor" className="doctor-image" /></td>
                <td>{doctor.first_name}</td>
                <td>{doctor.last_name}</td>
                <td>{doctor.email}</td>
                <td>{doctor.dob}</td>
                <td>{doctor.gender}</td>
                <td>{doctor.address}</td>
                <td>{doctor.biography}</td>
                <td className="dt-cell-action">
                  <DocTableAction />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
