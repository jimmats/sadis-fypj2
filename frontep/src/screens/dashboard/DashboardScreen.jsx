import { AreaCards, AreaCharts,AreaTop } from "../../components";
import { useContext } from 'react';
import { UserContext } from '../../UserContext';
import "../../components/dashboard/areaCards/AreaCards.scss";



const Dashboard = () => {
  const { user } = useContext(UserContext);
 
  return (
    <div className="content-area">
      <AreaTop />
      <div className="flex justify-center mt-8 mb-4">
      {user && <h2 className="text-xl info-text">Welcome, {user.lastName} {user.firstName}!</h2>}
      </div>
      <div className="flex justify-center mt-2 mb-8">
      <h3 className="mt-4 info-text">PAITENT: {user.patientID}</h3>
      </div>
      <AreaCards />
      <div className="flex justify-center" >
      <AreaCharts />
      </div>
      
    </div>
  );
};

export default Dashboard;
