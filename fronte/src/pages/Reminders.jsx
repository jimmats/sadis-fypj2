import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import AppTableAction from './TableAction/AppTableAction';
import { MdOutlineScheduleSend } from "react-icons/md";
import { Link } from 'react-router-dom';

export default function Reminders() {
  const [triages, setTriages] = useState([]);

  useEffect(() => {
    axios.get('/triage/upcoming_visits')
      .then(response => {
        console.log('Fetched triages:', response.data); // Log the response data
        setTriages(response.data);
      })
      .catch(error => console.error('Error fetching triages:', error));
  }, []);

  const calculateDaysRemaining = (returnDate) => {
    const today = new Date();
    const returnDateObj = new Date(returnDate);
    const diffTime = returnDateObj - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Convert milliseconds to days
  };

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h4 className="data-table-title">Upcoming Visits</h4>
        <Link to="/add_reminder" className="inline-block rounded-2xl p-1 flex justify-center items-center">
          <h5 className='data-table-info text-sm'>Send Custom Reminder</h5>
          <MdOutlineScheduleSend className="rounded-sm h-10 w-10" />
        </Link>
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>Return Date</th>
              <th>Patient Name</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Days Remaining</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {triages.map(triage => (
              <tr key={triage.email}>
                <td>{new Date(triage.returnDate).toLocaleDateString()}</td>
                <td>{triage.firstName} {triage.lastName}</td>
                <td>{triage.phoneNumber}</td>
                <td>{triage.email}</td>
                <td>{calculateDaysRemaining(triage.returnDate)}</td>
                <td className="dt-cell-action">
                  <AppTableAction 
                  email ={triage.email}
                  phoneNumber ={triage.phoneNumber}
                  returnDate ={triage.returnDate}
                  daysRemaining = {calculateDaysRemaining(triage.returnDate)}
                  firstName = {triage.firstName}
                  lastName = {triage.lastName}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
