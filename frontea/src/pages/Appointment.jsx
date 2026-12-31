import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import AppTableAction from './TableAction/AppTableAction';
import AddIcon from "../assets/icons/add.svg";
import { Link } from 'react-router-dom';

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get('/appointment')
      .then(response => setAppointments(response.data))
      .catch(error => console.error('Error fetching appointments:', error));
  }, []);



  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Latest Appointments</h4>
        <Link to="/add_appointment" className="inline-block rounded-2xl p-1 flex justify-center items-center">
        <h5 className='data-table-info text-sm'>Add Appointment</h5>
      <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Add Appointment" />
    </Link>
      
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Doctor Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(appointment => (
              <tr key={appointment.id}>
                <td>{appointment.id}</td>
                <td>{appointment.patient_name}</td>
                <td>{appointment.doctor_name}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.email}</td>
                <td>{appointment.phone}</td>
                <td className="dt-cell-action">
                    <AppTableAction />
                  </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
