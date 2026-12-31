import { useEffect, useState } from 'react';
import axios from 'axios';
import "../components/dashboard/areaTable/AreaTable.scss";
import DocTableAction from './TableAction/DocTableAction';
// import AddIcon from "../assets/icons/add.svg";
// import { Link } from 'react-router-dom';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('/users')
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  }, []);

  const handleSearch = () => {
    axios.get(`/users/search?query=${searchTerm}`)
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error searching users:', error));
  };

  return (
    <section className="content-area-table">
      {/* <div className="data-table-info">
        <h4 className="data-table-title">Users</h4>
        <Link to="/add_user" className="inline-block rounded-2xl p-1 flex justify-center items-center">
          <h5 className='data-table-info text-sm'>Add User</h5>
          <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Add User" />
        </Link>
      </div> */}
      <div className="data-table-search">
        <input
          type="text"
          placeholder="Search by username, email, etc."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className="data-table-diagram">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Email Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.email}</td>
                <td>
                  <div className="dt-status">
                    <span className={`dt-status-dot dot-${user.email_status === 'verified' ? 'green' : 'red'}`}></span>
                    <span className="dt-status-text">{user.email_status}</span>
                  </div>
                </td>
                <td className="dt-cell-action">
                  <DocTableAction userId ={user.id}/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
