import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import { useParams } from "react-router-dom";

export default function EditAppointments() {
  const [appointments, setAppointments] = useState([]);

  const {id} = useParams();

  useEffect(() => {
    // Fetch appointments data from API or source
    axios.get(`/edit_appointment/:${id}`)
      .then(response => setAppointments(response.data))
      .catch(error => console.error('Error fetching appointments:', error));
  }, []);

  // Function to handle editing appointment details (if needed)
  const handleEditAppointment = (id) => {
    // Implement your edit logic here
    console.log(`Editing appointment with ID ${id}`);
  };

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Edit Appointments</h4>
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Department</th>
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
                <td>{appointment.department}</td>
                <td>{appointment.doctor_name}</td>
                <td>{appointment.date}</td>
                <td>{appointment.time}</td>
                <td>{appointment.email}</td>
                <td>{appointment.phone}</td>
                <td>
                  <button onClick={() => handleEditAppointment(appointment.id)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
