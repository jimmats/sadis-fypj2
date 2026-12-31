import { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import Trimester1 from "../../../assets/images/trimester1.png";
import Trimester2 from "../../../assets/images/trimester 2.png";
import Trimester3 from "../../../assets/images/trimester 3.png";
import "./AreaProgChart.scss";
import axios from "axios";
import { UserContext } from '../../../UserContext';

// Utility function to calculate weeks remaining
const calculateWeeksRemaining = (edd) => {
  if (!edd) return 0; // Guard clause for missing edd
  const currentDate = new Date();
  const deliveryDate = new Date(edd);
  const timeDiff = deliveryDate.getTime() - currentDate.getTime();
  return Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24 * 7))); // Ensure non-negative weeks
};

const AreaProgChart = () => {
  const { user } = useContext(UserContext);
  const [currentWeek, setCurrentWeek] = useState(0);
  const [currentTrimester, setCurrentTrimester] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [initialStartDate, setInitialStartDate] = useState('');
  const [weeksRemaining, setWeeksRemaining] = useState(0);
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    const fetchLatestTriage = async () => {
      try {
        const response = await axios.get(`/triage/latestTriage/${user.patientID}`);
        const triage = response.data;

        // Log the entire triage data for debugging
        // console.log('Stringified triage data:', JSON.stringify(triage, null, 2));

        // Check if triage is an array and extract the first item
        const triageItem = Array.isArray(triage) ? triage[0] : triage;

        // Log specific fields from the extracted triage item
        // console.log('EDD:', triageItem.edd);
        // console.log('Initial Start Date (LMP):', triageItem.lmp);
        // console.log('Weeks of Amenorrhea:', triageItem.weeksOfAmenorrhea);

        const { edd, lmp, weeksOfAmenorrhea } = triageItem;

        // Ensure valid dates and state updates
        if (edd) {
          setDeliveryDate(new Date(edd).toLocaleDateString()); // Format as local date string
          setWeeksRemaining(calculateWeeksRemaining(edd));
        }
        if (lmp) {
          setInitialStartDate(new Date(lmp).toLocaleDateString()); // Format as local date string
        }
        if (weeksOfAmenorrhea !== undefined) {
          setCurrentWeek(weeksOfAmenorrhea);
        }

        // Determine trimester based on weeks of amenorrhea
        if (weeksOfAmenorrhea <= 13) {
          setCurrentTrimester(1);
        } else if (weeksOfAmenorrhea <= 27) {
          setCurrentTrimester(2);
        } else {
          setCurrentTrimester(3);
        }
      } catch (error) {
        console.error('Error fetching latest triage:', error);
      } finally {
        setLoading(false); // Set loading to false once the data is fetched
      }
    };

    if (user) {
      fetchLatestTriage();
    }
  }, [user]);

  const renderTrimesterImage = () => {
    switch (currentTrimester) {
      case 1:
        return <img src={Trimester1} alt="Trimester 1" />;
      case 2:
        return <img src={Trimester2} alt="Trimester 2" />;
      case 3:
        return <img src={Trimester3} alt="Trimester 3" />;
      default:
        return null;
    }
  };

  if (loading) {
    return <div>Loading...</div>; // Display a loading message while data is being fetched
  }

  return (
    <div className="progress-bar">
      <div className="progress-bar-info">
        <h5 className="progress-bar-title">Pregnancy Progress</h5>
        <div className="progress-info-data">
          <div className="info-data-value">Current Week: {currentWeek}</div>
          <div className="info-data-value">{weeksRemaining} Weeks Remaining</div>
          <div className="info-data-text">
            <p>Trimester: {currentTrimester}</p>
          </div>
          <div className="info-data-value">Initial Start Date: {initialStartDate || 'N/A'}</div>
          <div className="info-data-value">Expected Delivery Date: {deliveryDate || 'N/A'}</div>
        </div>
      </div>
      <div className="progress-chart-wrapper">
        <div className="circle-container">
          <div className="circle">
            <div className="circle-content">{renderTrimesterImage()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreaProgChart;

AreaProgChart.propTypes = {
  initialStartDate: PropTypes.string,
};
