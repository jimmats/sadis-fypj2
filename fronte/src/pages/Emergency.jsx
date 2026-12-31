import { useState, useEffect } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss"; // Importing the same table styling as Doctors component

const Emergency = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    axios.get('/getallcomplaints')
      .then(response => setComplaints(response.data))
      .catch(error => console.error('Error fetching complaints:', error));
  }, []);

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Complaints</h4>
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>Complaint ID</th>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Lodge Date Time</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map(complaint => (
              <tr key={complaint.complaintID}>
                <td>{complaint.complaintID}</td>
                <td>{complaint.userID}</td>
                <td>{complaint.name}</td>
                <td>{complaint.email}</td>
                <td>{complaint.phone}</td>
                <td>{complaint.subject}</td>
                <td>{complaint.message}</td>
                <td>{complaint.lodgeDateTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Emergency;
