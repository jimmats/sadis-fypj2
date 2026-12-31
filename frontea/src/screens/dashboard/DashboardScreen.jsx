// Dashboard.jsx
import { useContext } from 'react';
import { UserContext } from '../../UserContext';
import { AreaCards, AreaTable, AreaTop } from "../../components";

const Dashboard = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="content-area">
      <AreaTop />
      {user && <h2>Welcome, {user.username}!</h2>}
      <AreaCards />
      {/* <AreaCharts /> */}
      <AreaTable />
    </div>
  );
};

export default Dashboard;
