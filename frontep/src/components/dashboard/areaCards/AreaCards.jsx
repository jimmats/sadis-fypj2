import { useContext, useEffect, useState } from "react";
import AreaCard from "./AreaCard";
import "./AreaCards.scss";
import axios from 'axios';
import { UserContext } from "../../../UserContext";

const AreaCards = () => {
  const { user } = useContext(UserContext);
  const [triageCount, setTriageCount] = useState(0);
  const [nextVisitDate, setNextVisitDate] = useState('');
  const [fillValue, setFillValue] = useState(0);

  useEffect(() => {
    const fetchTriageCount = async () => {
      try {
        const response = await axios.get(`/triage/count_triages/${user.patientID}`);
        setTriageCount(response.data.countpt);
      } catch (error) {
        console.error('Error fetching triage count:', error);
      }
    };

    fetchTriageCount();
  }, [user.patientID]);

  useEffect(() => {
    axios.get(`/triage/latestTriage/${user.patientID}`)
      .then(response => {
        const triageArray = response.data;

        // Debugging: Log raw response data
        console.log('Raw response data:', triageArray);

        // Check if the response is an array and has at least one item
        if (!Array.isArray(triageArray) || triageArray.length === 0) {
          console.error('Invalid or empty response data:', triageArray);
          setNextVisitDate('Invalid Date');
          setFillValue(0);
          return;
        }

        // Extract the date from the first item
        const returnDate = triageArray[0].lmp; // Adjust property name as needed

        // Debugging: Log extracted date
        console.log('Extracted returnDate:', returnDate);

        // Validate and parse the date
        if (!returnDate || typeof returnDate !== 'string') {
          console.error('Invalid returnDate:', returnDate);
          setNextVisitDate('Invalid Date');
          setFillValue(0);
          return;
        }

        // Attempt to create a Date object
        const visitDate = new Date(returnDate);

        // Check if the date is valid
        if (isNaN(visitDate.getTime())) {
          console.error('Invalid Date object:', visitDate);
          setNextVisitDate('Invalid Date');
          setFillValue(0);
          return;
        }

        // Convert ISO string to local date string
        const formattedDate = visitDate.toLocaleDateString('en-GB'); // Change format if needed

        setNextVisitDate(formattedDate);

        const today = new Date();
        const timeDiff = visitDate - today;
        const daysRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

        // Debugging: Log calculated days
        console.log('Days Remaining:', daysRemaining);

        // Use the number of days remaining as the fill value
        setFillValue(daysRemaining);
      })
      .catch(error => {
        console.error('Error fetching latest triage:', error);
        setNextVisitDate('Error');
        setFillValue(0);
      });
  }, [user.patientID]);

  return (
    <section className="content-area-cards">
      <AreaCard
        colors={["#e4e8ef", "#4ce13f"]}
       FillValue={fillValue} // Use fillValue here
        cardInfo={{
          title: "Next Visit Date",
          value: nextVisitDate || 'N/A',
          text: "Next Antenatal Visit Date",
        }}
      />
      <AreaCard
        colors={["#e4e8ef", "#f29a2e"]}
        percentFillValue={40} // This can be updated as needed
        cardInfo={{
          title: "Triages",
          value: triageCount.toString(),
          text: "Your Triages",
        }}
      />
    </section>
  );
};

export default AreaCards;
